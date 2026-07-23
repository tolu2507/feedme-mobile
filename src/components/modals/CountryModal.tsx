import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, View, Dimensions, Modal } from 'react-native';
import { theme } from '../../constants/theme';
import StyledText from '../styledtext';
import countries from '../../constant/countries';
import { X } from 'lucide-react-native';

const { height } = Dimensions.get('window');

interface CountryModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (country: typeof countries[0]) => void;
}

export const CountryModal = ({ visible, onClose, onSelect }: CountryModalProps) => {
  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <StyledText text="Select Country" size={16} family="Proxima Nova Alt Semibold" colors={theme.colors.black} />
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <X color={theme.colors.gray} size={24} />
            </Pressable>
          </View>
          <FlatList
            data={countries}
            renderItem={({ item: country }) => {
              let img = `https://flagcdn.com/w40/${country.flag}.png`;
              return (
                <Pressable
                  onPress={() => {
                    onSelect(country);
                    onClose();
                  }}
                  style={({ pressed }) => [
                    styles.row,
                    pressed && { backgroundColor: theme.colors.lightwhite },
                  ]}
                >
                  <View style={styles.count}>
                    <Image source={{ uri: img }} style={styles.image} />
                    <StyledText text={country.name} size={16} family="Proxima Nova Alt Semibold" colors={theme.colors.black} />
                  </View>
                  <StyledText text={country.code} size={14} family="Proxima Nova Alt Semibold" colors={theme.colors.green} />
                </Pressable>
              );
            }}
            keyExtractor={(item) => item.code + item.name}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  backdrop: { flex: 1 },
  sheet: { height: height * 0.7, backgroundColor: '#fff', borderTopLeftRadius: 16, borderTopRightRadius: 16, overflow: 'hidden', paddingBottom: 20 },
  header: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: theme.colors.lightwhite, position: 'relative' },
  closeBtn: { position: 'absolute', right: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.lightwhite, paddingVertical: 12, paddingHorizontal: 16 },
  count: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  image: { width: 30, height: 30, borderRadius: 15, borderWidth: 0.5, borderColor: theme.colors.lightwhite },
});
