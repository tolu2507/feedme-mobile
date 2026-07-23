import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Pressable, Image, Dimensions, Modal } from 'react-native';
import { theme } from '../../constants/theme';
import StyledText from '../styledtext';
import Button from '../button';
import { X, CreditCard, Wallet } from 'lucide-react-native';

const { height } = Dimensions.get('window');

interface PaymentModalProps {
  visible: boolean;
  onClose: () => void;
  selected: string;
  setSelected: (val: string) => void;
  amount: number;
  total: number;
  onPay: (method: string) => void;
  loading?: boolean;
}

const paymentMethods = [
  { name: 'Paystack', icon: <CreditCard size={40} color={theme.colors.green} /> },
  { name: 'Wallet', icon: <Wallet size={40} color={theme.colors.gold} /> },
];

export const PaymentModal = ({ visible, onClose, selected, setSelected, amount, total, onPay, loading }: PaymentModalProps) => {
  
  const handlePay = () => {
    onPay(selected);
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <StyledText text="Payment Methods" size={16} family="Proxima Nova Alt Semibold" colors={theme.colors.black} />
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <X color={theme.colors.gray} size={24} />
            </Pressable>
          </View>
          
          <FlatList
            data={paymentMethods}
            keyExtractor={it => it.name}
            numColumns={2}
            contentContainerStyle={{ padding: 16, paddingBottom: 20 }}
            renderItem={({ item }) => (
              <View style={{ flex: 1, paddingHorizontal: 6 }}>
                <Pressable
                  onPress={() => setSelected(item.name)}
                  style={[
                    styles.methodCard,
                    {
                      borderColor: selected === item.name ? theme.colors.green : theme.colors.lightwhite,
                      backgroundColor: selected === item.name ? theme.colors.lightgreen : theme.colors.lightwhite,
                    }
                  ]}
                >
                  <View style={styles.iconContainer}>
                    {item.icon}
                  </View>
                  <StyledText text={item.name} size={16} family="Proxima Nova Alt Semibold" align="center" colors={theme.colors.black} />
                  <StyledText text={`Pay with ${item.name}`} size={14} family="Proxima Nova Alt Regular" align="center" colors={theme.colors.black} />
                  <StyledText text={`Amount : N${total}`} size={12} family="Proxima Nova Alt Bold" align="center" colors={theme.colors.black} />
                </Pressable>
              </View>
            )}
            ListFooterComponent={
              <View style={{ marginTop: 24 }}>
                <Button
                  text="Pay"
                  action={handlePay}
                  style={styles.payBtn}
                  loading={loading}
                />
              </View>
            }
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  backdrop: { flex: 1 },
  sheet: { maxHeight: height * 0.8, width: '100%', backgroundColor: '#fff', borderTopLeftRadius: 16, borderTopRightRadius: 16, overflow: 'hidden' },
  header: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: theme.colors.lightwhite, position: 'relative' },
  closeBtn: { position: 'absolute', right: 16 },
  methodCard: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderRadius: 16,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  payBtn: {
    backgroundColor: theme.colors.green,
    borderRadius: 8,
  }
});
