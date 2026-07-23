import { View, StyleSheet, FlatList, Pressable, Image, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../constants/theme';
import StyledText from '../../components/styledtext';
import SpacebetweenView from '../../components/spacebetweencomponet';
import { Minus, Plus, Trash2, Check } from 'lucide-react-native';
import Button from '../../components/button';
import { 
  useCartQuery, 
  useClearCartMutation, 
  useUpdateCartQuantityMutation, 
  useRemoveCartItemMutation 
} from '../../api/services/cart-api';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { ProductModal } from '../../components/modals/ProductModal';

const { width } = Dimensions.get('window');

export default function CartScreen() {
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const { data: cartItems, isLoading } = useCartQuery();
  const clearCartMutation = useClearCartMutation();
  const updateQuantityMutation = useUpdateCartQuantityMutation();
  const removeItemMutation = useRemoveCartItemMutation();

  // Local state for fast quantity updates and selected items
  const [localCart, setLocalCart] = useState<any[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Sync server data to local state
  useEffect(() => {
    const items = Array.isArray(cartItems) ? cartItems : (cartItems as any)?.items || (cartItems as any)?.data || [];
    setLocalCart(items);
    
    // Automatically select all items initially
    const ids = new Set<string>();
    items.forEach((item: any) => {
      const id = item.id?.toString() || item.cart_id?.toString();
      if (id) ids.add(id);
    });
    setSelectedIds(ids);
  }, [cartItems]);

  const handleClearCart = () => {
    clearCartMutation.mutate();
  };

  const handleUpdateQuantity = (cartId: string, currentQuantity: number, action: 'add' | 'sub') => {
    const newQuantity = action === 'add' ? currentQuantity + 1 : currentQuantity - 1;
    
    // Optimistic UI Update
    setLocalCart(prev => prev.map(item => {
      const id = item.id?.toString() || item.cart_id?.toString();
      if (id === cartId) {
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));

    if (newQuantity <= 0) {
      removeItemMutation.mutate(cartId);
    } else {
      updateQuantityMutation.mutate({ cartid: cartId, quantity: newQuantity });
    }
  };

  const toggleSelectItem = (cartId: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(cartId)) {
      newSelected.delete(cartId);
    } else {
      newSelected.add(cartId);
    }
    setSelectedIds(newSelected);
  };

  const handleCheckout = () => {
    if (selectedIds.size === 0) return;
    router.push({
      pathname: '/checkout',
      params: { selectedCartIds: Array.from(selectedIds).join(',') }
    });
  };

  const total = localCart
    .filter(item => selectedIds.has(item.id?.toString() || item.cart_id?.toString()))
    .reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0) || 0;
  
  // Progress logic (e.g. 50,000 for free delivery)
  const deliveryGoal = 50000;
  const progressValue = total > deliveryGoal ? 100 : (total / deliveryGoal) * 100;
  const remainder = deliveryGoal - total;

  if (isLoading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.green} />
        <StyledText text="Loading cart..." size={12} colors={theme.colors.gray} family="Montserrat_500Medium" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ProductModal
        visible={!!selectedProduct}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <SpacebetweenView
        first={
          <StyledText
            text={`Shopping Cart (${localCart.length || 0})`}
            size={16}
            family="Proxima Nova Alt Bold"
            align="left"
            colors={theme.colors.black}
            lineHeight={30}
          />
        }
        second={
          localCart.length > 0 ? (
            <Pressable onPress={handleClearCart}>
              <StyledText text="Clear All" size={14} colors={theme.colors.red} />
            </Pressable>
          ) : <View />
        }
      />
      <View style={{ height: 16 }} />

      {localCart.length > 0 ? (
        <>
          {/* Delivery Progress Bar */}
          <View style={styles.progressContainer}>
            <SpacebetweenView
              first={<StyledText text="Free Delivery Goal" size={11} colors={theme.colors.gray} family="Montserrat_500Medium" />}
              second={<StyledText text={`N ${total} / N ${deliveryGoal}`} size={11} colors={theme.colors.gray} family="Montserrat_600SemiBold" />}
            />
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${progressValue}%` }]} />
            </View>
            {remainder > 0 && (
              <StyledText 
                text={`Add N ${remainder} more to get free delivery!`} 
                size={11} 
                colors={theme.colors.green} 
                family="Montserrat_500Medium"
                align="left"
              />
            )}
          </View>
          <View style={{ height: 16 }} />

          {/* Cart Items */}
          <FlatList
            data={localCart}
            keyExtractor={(item) => item.id?.toString() || item.cart_id?.toString()}
            renderItem={({ item }) => {
              const itemId = item.id?.toString() || item.cart_id?.toString();
              const isChecked = selectedIds.has(itemId);

              return (
                <View style={styles.cardWrapper}>
                  {/* Custom Checkbox on the left */}
                  <Pressable 
                    onPress={() => toggleSelectItem(itemId)} 
                    style={[styles.checkbox, isChecked && styles.checkboxActive]}
                  >
                    {isChecked && <Check color={theme.colors.white} size={14} strokeWidth={3} />}
                  </Pressable>

                  <Pressable 
                    style={styles.cartCard}
                    onPress={() => setSelectedProduct(item.products || item.product || item.option)}
                  >
                    <Image 
                      source={{ uri: item.option?.image || item.products?.images?.[0] || item.product?.images?.[0] || 'https://via.placeholder.com/80' }} 
                      style={styles.itemImage} 
                    />
                    <View style={styles.itemDetails}>
                      <StyledText text={item.products?.name || item.product?.name || 'Product'} size={13} family="Proxima Nova Alt Semibold" colors={theme.colors.black} align="left" nol={1} />
                      <StyledText text={`N ${item.price}`} size={14} family="Proxima Nova Alt Bold" colors={theme.colors.green} align="left" />
                      
                      <View style={styles.itemActions}>
                        <View style={styles.quantityControl}>
                          <Pressable 
                            onPress={() => handleUpdateQuantity(itemId, item.quantity, 'sub')}
                            style={styles.qtyBtn}
                            disabled={removeItemMutation.isPending}
                          >
                            <Minus color={theme.colors.black} size={12} />
                          </Pressable>
                          <StyledText text={item.quantity.toString()} size={13} family="Proxima Nova Alt Semibold" colors={theme.colors.black} />
                          <Pressable 
                            onPress={() => handleUpdateQuantity(itemId, item.quantity, 'add')}
                            style={styles.qtyBtn}
                          >
                            <Plus color={theme.colors.black} size={12} />
                          </Pressable>
                        </View>
                        <Pressable 
                          onPress={() => removeItemMutation.mutate(itemId)}
                          style={styles.trashBtn}
                        >
                          <Trash2 color={theme.colors.red} size={16} />
                        </Pressable>
                      </View>
                    </View>
                  </Pressable>
                </View>
              );
            }}
            contentContainerStyle={{ paddingBottom: 140 }}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.stickyFooter}>
            <SpacebetweenView
              first={<StyledText text="Selected Total" size={13} family="Proxima Nova Alt Semibold" colors={theme.colors.gray} />}
              second={<StyledText text={`N ${total}`} size={15} family="Proxima Nova Alt Bold" colors={theme.colors.black} />}
            />
            <View style={{ height: 12 }} />
            <Button
              text={`Checkout Selected (${selectedIds.size})`}
              action={handleCheckout}
              disabled={selectedIds.size === 0}
              style={[styles.checkoutBtn, selectedIds.size === 0 && { opacity: 0.5 }]}
            />
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <Trash2 color={theme.colors.gray} size={48} />
          </View>
          <View style={{ height: 24 }} />
          <StyledText text="Your cart is empty" size={15} colors={theme.colors.black} family="Montserrat_600SemiBold" />
          <View style={{ height: 8 }} />
          <StyledText text="Looks like you haven't added anything to your cart yet." size={12} colors={theme.colors.gray} family="Montserrat_400Regular" />
          <View style={{ height: 32 }} />
          <Button
            text="Start Shopping"
            action={() => router.push('/(tabs)')}
            style={[styles.checkoutBtn, { width: '80%' }]}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.lightwhite,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.lightwhite,
  },
  progressContainer: {
    backgroundColor: theme.colors.surface,
    padding: 14,
    borderRadius: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: theme.colors.lightwhite,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: theme.colors.green,
  },
  cardWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.gray,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
  },
  checkboxActive: {
    backgroundColor: theme.colors.green,
    borderColor: theme.colors.green,
  },
  cartCard: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    backgroundColor: theme.colors.surface,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  itemImage: {
    width: 76,
    height: 76,
    borderRadius: 12,
    backgroundColor: theme.colors.lightwhite,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.lightwhite,
    borderRadius: 16,
    paddingHorizontal: 8,
    height: 32,
    width: 90,
  },
  qtyBtn: {
    padding: 4,
  },
  trashBtn: {
    padding: 6,
    backgroundColor: theme.colors.lightred,
    borderRadius: 16,
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.surface,
    padding: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    ...theme.shadows.md,
  },
  checkoutBtn: {
    backgroundColor: theme.colors.green,
    borderRadius: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  }
});
