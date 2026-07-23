import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { theme } from '../constants/theme';
import StyledText from '../components/styledtext';
import SpacebetweenView from '../components/spacebetweencomponet';
import Button from '../components/button';
import { ChevronLeft, Gift, FileText, MapPin, Map, Check } from 'lucide-react-native';
import { useCartQuery, useClearCartMutation } from '../api/services/cart-api';
import { useInitializeOrderMutation } from '../api/services/order-api';
import { useAuthStore } from '../lib/stores/auth-store';
import { usePaystack } from 'react-native-paystack-webview';
import Toast from 'react-native-toast-message';
import { AddressModal } from '../components/modals/AddressModal';
import { LocationModal } from '../components/modals/LocationModal';
import { PaymentModal } from '../components/modals/PaymentModal';
import { Address } from '../interface/application/address';
import ProgressBar from '../components/progressbar';

const Spacer = () => <View style={{ height: 12 }} />;

export default function CheckoutScreen() {
  const router = useRouter();
  const email = useAuthStore((state) => state.userEmail);
  const { selectedCartIds } = useLocalSearchParams();
  const { data: cartItems } = useCartQuery();
  const initializeOrderMutation = useInitializeOrderMutation();
  const clearCartMutation = useClearCartMutation();
  
  // Import the usePayWithWalletMutation from wallet-api
  const { usePayWithWalletMutation } = require('../api/services/wallet-api');
  const payWithWalletMutation = usePayWithWalletMutation();
  
  const { popup } = usePaystack();

  const [deliveryType, setDeliveryType] = useState('Standard Delivery');
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [address, setAddress] = useState<Address | null>(null);
  const [locationName, setLocationName] = useState<string>('Select local government');
  const [locationPrice, setLocationPrice] = useState<number>(0);

  // States for Leave a Note & Send as Gift
  const [note, setNote] = useState('');
  const [isGift, setIsGift] = useState(false);
  const [showNoteInput, setShowNoteInput] = useState(false);

  const cartArray = Array.isArray(cartItems) ? cartItems : (cartItems as any)?.items || (cartItems as any)?.data || [];

  const selectedIdsList = typeof selectedCartIds === 'string' ? selectedCartIds.split(',') : [];
  const selectedCartItems = selectedIdsList.length > 0 
    ? cartArray.filter((item: any) => selectedIdsList.includes(item.id?.toString() || item.cart_id?.toString()))
    : cartArray;
  
  const subTotal = selectedCartItems?.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0) || 0;
  
  const getRemainder = (rem: number) => rem > 0 ? rem : 0;
  const remainder = 50000 - subTotal;
  const progressValue = subTotal > 49999 ? 100 : (subTotal / 50000) * 100;
  
  const hasSelectedLGA = locationName !== 'Select local government';
  const baseDeliveryFee = getRemainder(remainder) === 0 ? 0 : (hasSelectedLGA ? locationPrice : 0);
  const deliveryFee = hasSelectedLGA 
    ? (deliveryType === 'Priority Delivery' ? baseDeliveryFee + 500 : baseDeliveryFee)
    : 0;
  const serviceFee = 0;
  const promotion = 0;
  
  const total = subTotal + deliveryFee + serviceFee + promotion;

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Paystack');

  const handleInitializeOrder = () => {
    if (total <= 0) return;
    if (!address) {
      Toast.show({ type: 'error', text1: 'Delivery address is required' });
      return;
    }
    if (locationName === 'Select local government') {
      Toast.show({ type: 'error', text1: 'Local Government Area (LGA) is required' });
      return;
    }
    setShowPaymentModal(true);
  };

  const handlePay = (method: string) => {
    const orderItems = (selectedCartItems || []).map((item: any) => ({
      productId: item.product_id,
      bundleId: null,
      quantity: item.quantity,
      price: item.price,
      option: item.option || null,
      offerId: null,
    }));

    const orderData = {
      userId: "mobile-user",
      cartItems: orderItems,
      shippingAddress: {
        fullName: address?.label || "Customer",
        street: address?.street || "None",
        location: locationName,
        phone: address?.phone || "0000000000",
        note: note || undefined,
        isGift: isGift || undefined,
      },
      totalAmount: subTotal,
      totalAmountPaid: total,
      deliveryFee,
      local_government: locationName,
      voucherId: null,
      paymentMethod: method,
    };

    if (method === 'Wallet') {
      const emailData = {
        adminEmail: 'orders.feedmeafrica@gmail.com',
        userEmail: email || 'customer@feedme.com',
        adminOrderProps: {
          orderNumber: '',
          customerName: address?.label || 'Customer',
          customerPhone: address?.phone || '0000000000',
          itemsOrdered: orderItems.map((it: any) => ({
            title: 'Product',
            price: it.price,
            quantity: it.quantity,
          })),
          deliveryAddress: address?.street || 'None',
          localGovernment: locationName,
        },
        userOrderProps: {
          orderNumber: '',
          customerName: address?.label || 'Customer',
          customerPhone: address?.phone || '0000000000',
          itemsOrdered: orderItems.map((it: any) => ({
            title: 'Product',
            price: it.price,
            quantity: it.quantity,
          })),
          deliveryAddress: address?.street || 'None',
          deliveryFee,
          serviceCharge: serviceFee,
          totalAmount: subTotal,
          totalAmountPaid: total,
          userid: "mobile-user",
        },
      };

      payWithWalletMutation.mutate({ orderData, emailData }, {
        onSuccess: (res: any) => {
          setShowPaymentModal(false);
          if (res.success) {
            clearCartMutation.mutate();
            Toast.show({
              type: 'success',
              text1: 'Payment Successful',
              text2: 'Paid via Wallet',
            });
            router.replace('/(tabs)');
          } else {
            Toast.show({ type: 'error', text1: 'Wallet Payment Failed', text2: res.message || 'Insufficient funds' });
          }
        },
        onError: () => {
           Toast.show({ type: 'error', text1: 'Wallet Payment Failed' });
        }
      });
      return;
    }

    // Paystack Flow
    initializeOrderMutation.mutate({
      email: email || "customer@feedme.com",
      amount: total,
      orderDetails: orderData
    }, {
      onSuccess: (orderId) => {
        setShowPaymentModal(false);
        popup.checkout({
          email: email || "customer@feedme.com",
          amount: total, // Paystack Webview already handles Naira conversion
          reference: `ORDER_${Date.now()}_${orderId}`,
          onCancel: () => {
            Toast.show({ type: 'info', text1: 'Payment Cancelled' });
          },
          onSuccess: (res: any) => {
            clearCartMutation.mutate();
            Toast.show({
              type: 'success',
              text1: 'Payment Successful',
              text2: 'Your order has been placed!',
            });
            router.replace('/(tabs)');
          },
        });
      }
    });
  };

  const DeliveryOption = ({ title, extra }: { title: string, extra?: string }) => (
    <Pressable 
      style={styles.deliveryOption}
      onPress={() => setDeliveryType(title)}
    >
      <View style={[styles.radio, deliveryType === title && styles.radioActive]}>
        {deliveryType === title && <View style={styles.radioInner} />}
      </View>
      <View style={{ flex: 1 }}>
        <StyledText text={title} size={12} family="Proxima Nova Alt Regular" colors={theme.colors.black} align="left" />
        {extra && <StyledText text={extra} size={11} family="Proxima Nova Alt Regular" colors={theme.colors.gray} align="left" />}
      </View>
    </Pressable>
  );

  const IconTextActionButton = ({ icon, text, sub, action, actionText }: any) => (
    <Pressable onPress={action} style={styles.actionRow}>
      <SpacebetweenView
        first={
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            {icon}
            <View style={{ flex: 1, paddingRight: 8 }}>
              <StyledText text={text} size={12} family="Proxima Nova Alt Regular" colors={theme.colors.black} align="left" />
              {sub && <StyledText text={sub} size={11} colors={theme.colors.gray} align="left" />}
            </View>
          </View>
        }
        second={
          actionText ? (
            <Pressable style={styles.smallBtn} onPress={action}>
              <StyledText text={actionText} size={11} family="Proxima Nova Alt Bold" colors={theme.colors.green} />
            </Pressable>
          ) : (
            <ChevronLeft color={theme.colors.gray} style={{ transform: [{ rotate: '180deg' }] }} size={16} />
          )
        }
      />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <SpacebetweenView
        first={
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <ChevronLeft color={theme.colors.black} size={28} />
            <StyledText text="Checkout" size={15} family="Proxima Nova Condensed Semibold" colors={theme.colors.black} />
          </Pressable>
        }
        second={<View />}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        
        {/* Order Items Preview */}
        <StyledText text="Order Summary" size={13} family="Proxima Nova Alt Semibold" align="left" colors={theme.colors.black} />
        <Spacer />
        <View style={styles.cardContainer}>
           <StyledText text={`Items to Checkout: ${selectedCartItems?.length || 0}`} size={12} colors={theme.colors.black} align="left" />
           <Spacer />
           {selectedCartItems.map((item: any, index: number) => (
             <View key={index} style={styles.itemPreviewRow}>
               <StyledText text={`• ${item.products?.name || item.product?.name || 'Product'} (x${item.quantity})`} size={11} colors={theme.colors.gray} align="left" />
               <StyledText text={`N ${item.price * item.quantity}`} size={11} colors={theme.colors.black} align="right" />
             </View>
           ))}
        </View>

        <View style={{ height: 16 }} />

        {/* Delivery Options */}
        <StyledText text="Delivery Method" size={13} family="Proxima Nova Alt Semibold" align="left" colors={theme.colors.black} />
        <Spacer />
        <View style={{ gap: 8 }}>
          <DeliveryOption title="Standard Delivery" />
          <DeliveryOption title="Priority Delivery" extra="+ N 500" />
          <DeliveryOption title="Scheduled Delivery" />
        </View>

        <View style={{ height: 16 }} />

        {/* Addresses & Locations */}
        <StyledText text="Delivery Address" size={13} family="Proxima Nova Alt Semibold" align="left" colors={theme.colors.black} />
        <Spacer />
        <View style={{ gap: 8 }}>
          <IconTextActionButton 
            icon={<MapPin color={theme.colors.black} size={18} />} 
            text={address ? `${address.street}, ${address.city}` : 'No address selected'}
            sub="Shipping Destination"
            action={() => setShowAddressModal(true)}
            actionText="Change"
          />
          
          <IconTextActionButton 
            icon={<Map color={theme.colors.black} size={18} />} 
            text={locationName}
            sub={locationPrice > 0 
              ? (getRemainder(remainder) === 0 
                  ? 'Delivery Fee: N 0 (Free Standard Delivery)' 
                  : `Delivery Fee: N ${locationPrice}`) 
              : 'Select to calculate fee'}
            action={() => setShowLocationModal(true)}
            actionText={locationName === 'Select local government' ? 'Select LGA' : 'Change LGA'}
          />
        </View>

        <View style={{ height: 16 }} />

        {/* Gift & Note Section */}
        <StyledText text="Additional Options" size={13} family="Proxima Nova Alt Semibold" align="left" colors={theme.colors.black} />
        <Spacer />
        <View style={{ gap: 8 }}>
          {/* Send as Gift (Checkbox style) */}
          <Pressable style={styles.actionRow} onPress={() => setIsGift(!isGift)}>
            <SpacebetweenView
              first={
                <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                  <Gift color={theme.colors.black} size={18} />
                  <StyledText text="Send as a gift to someone" size={12} family="Proxima Nova Alt Regular" colors={theme.colors.black} align="left" />
                </View>
              }
              second={
                <View style={[styles.checkbox, isGift && styles.checkboxActive]}>
                  {isGift && <Check color={theme.colors.white} size={12} strokeWidth={3} />}
                </View>
              }
            />
          </Pressable>

          {/* Leave a Note */}
          <Pressable style={styles.actionRow} onPress={() => setShowNoteInput(!showNoteInput)}>
            <SpacebetweenView
              first={
                <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                  <FileText color={theme.colors.black} size={18} />
                  <StyledText text={note ? 'Note attached' : 'Leave a note for courier'} size={12} family="Proxima Nova Alt Regular" colors={theme.colors.black} align="left" />
                </View>
              }
              second={
                <StyledText text={showNoteInput ? 'Close' : 'Add'} size={11} family="Proxima Nova Alt Bold" colors={theme.colors.green} />
              }
            />
          </Pressable>

          {showNoteInput && (
            <View style={styles.noteInputContainer}>
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Write delivery instructions here..."
                placeholderTextColor={theme.colors.gray}
                multiline
                style={styles.noteInput}
              />
            </View>
          )}
        </View>

        <View style={{ height: 20 }} />

        {/* Totals Section */}
        <View style={{ gap: 10, paddingVertical: 12, borderTopWidth: 1, borderTopColor: theme.colors.border }}>
          <SpacebetweenView first={<StyledText text="Subtotal" size={12} colors={theme.colors.black} />} second={<StyledText text={`N ${subTotal}`} size={12} colors={theme.colors.black} />} />
          <SpacebetweenView first={<StyledText text="Promotion" size={12} colors={theme.colors.green} />} second={<StyledText text={`N ${promotion}`} size={12} colors={theme.colors.green} />} />
          <SpacebetweenView first={<StyledText text="Delivery fee" size={12} colors={theme.colors.black} />} second={<StyledText text={`N ${deliveryFee}`} size={12} colors={theme.colors.black} />} />
          <SpacebetweenView first={<StyledText text="Service fee" size={12} colors={theme.colors.black} />} second={<StyledText text={`N ${serviceFee}`} size={12} colors={theme.colors.black} />} />
          
          <View style={[styles.progressBox, { borderColor: getRemainder(remainder) === 0 ? theme.colors.green : theme.colors.gold }]}>
            <ProgressBar
              text={getRemainder(remainder) === 0 ? 'Congratulations, you qualify for free standard delivery.' : `Add N${getRemainder(remainder)} more to qualify for free standard delivery.`}
              percent={progressValue}
              colors={getRemainder(remainder) === 0 ? theme.colors.green : theme.colors.gold}
            />
          </View>
          
          <Spacer />
          <SpacebetweenView 
            first={<StyledText text="Total Amount" size={13} family="Proxima Nova Alt Bold" colors={theme.colors.black} />} 
            second={<StyledText text={`N ${total}`} size={14} family="Proxima Nova Alt Bold" colors={theme.colors.green} />} 
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          text="Make Payment"
          action={handleInitializeOrder}
          loading={initializeOrderMutation.isPending}
          style={styles.payBtn}
        />
      </View>
      
      <AddressModal 
        visible={showAddressModal} 
        onClose={() => setShowAddressModal(false)} 
        onSelectAddress={(addr) => setAddress(addr)}
      />
      <LocationModal 
        visible={showLocationModal} 
        onClose={() => setShowLocationModal(false)}
        onSelect={(locName, price) => {
          setLocationName(locName);
          setLocationPrice(price);
        }}
      />
      <PaymentModal
        visible={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        selected={paymentMethod}
        setSelected={setPaymentMethod}
        amount={total}
        total={total}
        onPay={handlePay}
        loading={initializeOrderMutation.isPending}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.lightwhite,
    paddingHorizontal: theme.spacing.md,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
  },
  cardContainer: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  itemPreviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  deliveryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: theme.colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.lightwhite,
  },
  checkboxActive: {
    backgroundColor: theme.colors.green,
    borderColor: theme.colors.green,
  },
  radioActive: {
    borderColor: theme.colors.green,
    backgroundColor: theme.colors.lightgreen,
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.green,
  },
  actionRow: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  smallBtn: {
    backgroundColor: theme.colors.lightgreen,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.radius.full,
  },
  progressBox: {
    padding: theme.spacing.md,
    borderWidth: 1,
    borderRadius: theme.radius.lg,
    marginTop: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    ...theme.shadows.md,
  },
  payBtn: {
    backgroundColor: theme.colors.green,
    borderRadius: theme.radius.full,
  },
  noteInputContainer: {
    marginTop: 4,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  noteInput: {
    height: 60,
    fontSize: 12,
    color: theme.colors.black,
    fontFamily: 'Montserrat_400Regular',
    textAlignVertical: 'top',
  }
});
