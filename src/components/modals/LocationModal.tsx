import React from 'react';
import { Modal, View, StyleSheet, Pressable, Dimensions, FlatList } from 'react-native';
import { theme } from '../../constants/theme';
import StyledText from '../styledtext';
import { X, MapPin } from 'lucide-react-native';
import { useDeliveryLocationsQuery } from '../../api/services/address-api';
import { useLocationStore } from '../../lib/stores/location-store';

const { height } = Dimensions.get('window');

interface LocationModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect?: (location: string, price: number) => void;
}

export const LocationModal = ({ visible, onClose, onSelect }: LocationModalProps) => {
  const { data: locations, isLoading } = useDeliveryLocationsQuery();
  const setLocation = useLocationStore((state) => state.setLocation);
  const selectedLocation = useLocationStore((state) => state.selectedLocation);

  const handleSelect = (locName: string, price: number) => {
    setLocation(locName);
    if (onSelect) {
      onSelect(locName, price);
    }
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        
        <View style={styles.sheet}>
          <View style={styles.header}>
            <StyledText text="Select Delivery Location" size={13} family="Proxima Nova Alt Bold" colors={theme.colors.black} />
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <X color={theme.colors.black} size={24} />
            </Pressable>
          </View>

          {isLoading ? (
            <View style={styles.center}>
              <StyledText text="Loading locations..." size={12} colors={theme.colors.gray} />
            </View>
          ) : (
            <FlatList
              data={locations || []}
              keyExtractor={(item: any, i) => item.id?.toString() || i.toString()}
              contentContainerStyle={{ padding: 16 }}
              renderItem={({ item }) => (
                <Pressable 
                  style={[styles.locationRow, selectedLocation === item.name && styles.locationRowActive]}
                  onPress={() => handleSelect(item.name || item.address || 'Unknown Location', item.price || 0)}
                >
                  <View style={styles.iconBox}>
                    <MapPin color={selectedLocation === item.name ? theme.colors.green : theme.colors.gray} size={20} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <StyledText 
                      text={item.name || item.address || 'Location'} 
                      size={11} 
                      colors={theme.colors.black} 
                      align="left" 
                    />
                  </View>
                </Pressable>
              )}
              ListEmptyComponent={
                <View style={styles.center}>
                  <StyledText text="No delivery locations found." size={12} colors={theme.colors.gray} />
                </View>
              }
            />
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
  },
  sheet: {
    height: height * 0.6,
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightwhite,
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    right: 16,
    backgroundColor: theme.colors.lightwhite,
    borderRadius: 20,
    padding: 4,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightwhite,
    gap: 12,
  },
  locationRowActive: {
    backgroundColor: theme.colors.green + '05',
    borderRadius: 8,
    borderBottomWidth: 0,
    paddingHorizontal: 8,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.lightwhite,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
