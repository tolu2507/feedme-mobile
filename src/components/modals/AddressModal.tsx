import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, Pressable, Modal } from 'react-native';
import { theme } from '../../constants/theme';
import StyledText from '../styledtext';
import { X, MapPin, Plus } from 'lucide-react-native';
import { Address } from '../../interface/application/address';
import { useAddressesQuery, useCreateAddressMutation, useUpdateAddressMutation } from '../../api/services/address-api';
import { Input } from '../input';
import { CountryModal } from './CountryModal';
import { LocationModal } from './LocationModal';
import { useUserStore } from '../../lib/stores/user-store';

const { height } = Dimensions.get('window');

interface AddressModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectAddress?: (address: Address) => void;
}

export const AddressModal = ({ visible, onClose, onSelectAddress }: AddressModalProps) => {
  const profile = useUserStore((state) => state.profile);
  const { data: addresses, isLoading } = useAddressesQuery();
  const createAddressMutation = useCreateAddressMutation();
  const updateAddressMutation = useUpdateAddressMutation();

  const [mode, setMode] = useState<'list' | 'create' | 'edit'>('list');
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);

  const [form, setForm] = useState<Partial<Address>>({
    label: profile?.name || '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    phone: '',
  });

  const handleSave = () => {
    if (mode === 'create') {
      createAddressMutation.mutate(form as Address, {
        onSuccess: () => setMode('list'),
      });
    } else if (mode === 'edit' && form.id) {
      updateAddressMutation.mutate({ id: form.id, address: form }, {
        onSuccess: () => setMode('list'),
      });
    }
  };

  const handleSelect = (addr: Address) => {
    setSelectedAddressId(addr.id);
    if (onSelectAddress) {
      onSelectAddress(addr);
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <StyledText 
              text={mode === 'list' ? 'List of Addresses' : mode === 'create' ? 'Add New Address' : 'Edit Address'} 
              size={16} 
              family="Proxima Nova Alt Semibold" 
              colors={theme.colors.black} 
            />
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <X color={theme.colors.gray} size={24} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={{ padding: 16 }}>
            {mode === 'list' ? (
              <>
                {isLoading ? (
                  <StyledText text="Loading..." size={14} colors={theme.colors.gray} align="center" />
                ) : (
                  addresses?.map((it: Address) => (
                    <Pressable 
                      key={it.id} 
                      style={styles.addressRow}
                      onPress={() => handleSelect(it)}
                    >
                      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', flex: 1 }}>
                        <View style={styles.iconBox}>
                          <MapPin color={theme.colors.gray} size={20} />
                        </View>
                        <View style={{ flex: 1 }}>
                          <StyledText text={it.label} size={14} family="Proxima Nova Alt Semibold" colors={theme.colors.black} />
                          <StyledText text={`${it.street} ${it.city} ${it.state}, ${it.country}`} size={12} colors={theme.colors.gray} />
                        </View>
                      </View>
                      <View style={[styles.radio, selectedAddressId === it.id && styles.radioSelected]}>
                        {selectedAddressId === it.id && <View style={styles.radioInner} />}
                      </View>
                    </Pressable>
                  ))
                )}

                <Pressable style={styles.addBtn} onPress={() => { setForm({ label: profile?.name || '' }); setMode('create'); }}>
                  <Plus color={theme.colors.green} size={20} />
                  <StyledText text="Add New Address" size={14} family="Proxima Nova Alt Semibold" colors={theme.colors.green} />
                </Pressable>
              </>
            ) : (
              <View style={{ gap: 12 }}>
                <Input
                  item={{
                    value: form.street || '',
                    onChange: (val) => setForm({ ...form, street: val }),
                    placeholder: 'Street Address',
                  }}
                  inputstyle={{ backgroundColor: theme.colors.lightwhite }}
                />
                <Input
                  item={{
                    value: form.phone || '',
                    onChange: (val) => setForm({ ...form, phone: val }),
                    placeholder: 'Phone Number',
                    keyboardType: 'phone-pad',
                  }}
                  right={
                    <Pressable onPress={() => setShowCountryModal(true)} style={{ padding: 8 }}>
                      <StyledText text={form.country || 'Country'} size={12} colors={theme.colors.green} />
                    </Pressable>
                  }
                  inputstyle={{ backgroundColor: theme.colors.lightwhite }}
                />
                <Pressable onPress={() => setShowLocationModal(true)}>
                  <Input
                    item={{
                      value: form.city || '',
                      onChange: () => {},
                      placeholder: 'City / Location',
                    }}
                    editable={false}
                    inputstyle={{ backgroundColor: theme.colors.lightwhite }}
                  />
                </Pressable>

                <Pressable style={styles.saveBtn} onPress={handleSave}>
                  <StyledText text="Save Address" size={16} family="Proxima Nova Alt Semibold" colors={theme.colors.white} align="center" />
                </Pressable>
                
                <Pressable style={styles.cancelBtn} onPress={() => setMode('list')}>
                  <StyledText text="Cancel" size={16} family="Proxima Nova Alt Semibold" colors={theme.colors.black} align="center" />
                </Pressable>
              </View>
            )}
          </ScrollView>
        </View>
      </View>

      <CountryModal 
        visible={showCountryModal} 
        onClose={() => setShowCountryModal(false)}
        onSelect={(c) => setForm({ ...form, country: c.name })}
      />
      <LocationModal
        visible={showLocationModal}
        onClose={() => setShowLocationModal(false)}
        onSelect={(locName) => setForm({ ...form, city: locName })}
      />
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  backdrop: { flex: 1 },
  sheet: { height: height * 0.8, backgroundColor: theme.colors.white, borderTopLeftRadius: 16, borderTopRightRadius: 16, overflow: 'hidden' },
  header: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: theme.colors.lightwhite, position: 'relative' },
  closeBtn: { position: 'absolute', right: 16 },
  addressRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: theme.colors.lightwhite },
  iconBox: { width: 40, height: 40, borderRadius: 8, borderWidth: 1, borderColor: theme.colors.lightwhite, justifyContent: 'center', alignItems: 'center' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1, borderColor: theme.colors.gray, justifyContent: 'center', alignItems: 'center' },
  radioSelected: { borderColor: theme.colors.green, backgroundColor: theme.colors.lightgreen },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: theme.colors.green },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, marginTop: 16, backgroundColor: theme.colors.lightgreen, borderRadius: 8 },
  saveBtn: { backgroundColor: theme.colors.green, padding: 16, borderRadius: 8, marginTop: 16 },
  cancelBtn: { backgroundColor: theme.colors.lightwhite, padding: 16, borderRadius: 8, marginTop: 8 },
});
