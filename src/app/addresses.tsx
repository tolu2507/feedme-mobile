import { View, StyleSheet, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';
import StyledText from '../components/styledtext';
import { useAddressesQuery, useRemoveAddressMutation } from '../api/services/address-api';
import { ArrowLeft, MapPin, Trash2, Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import SpacebetweenView from '../components/spacebetweencomponet';
import Button from '../components/button';

export default function AddressesScreen() {
  const router = useRouter();
  const { data: addressesData, isLoading } = useAddressesQuery();
  const removeAddressMutation = useRemoveAddressMutation();

  const addresses = Array.isArray(addressesData) ? addressesData : addressesData?.data || [];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft color={theme.colors.black} size={24} />
        </Pressable>
        <StyledText text="Saved Addresses" size={16} family="Proxima Nova Alt Bold" colors={theme.colors.black} />
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.green} />
          </View>
        ) : (
          <FlatList
            data={addresses}
            keyExtractor={(item: any, i) => item.id?.toString() || i.toString()}
            renderItem={({ item }) => (
              <View style={styles.addressCard}>
                <SpacebetweenView
                  first={
                    <View style={styles.addressLeft}>
                      <View style={styles.iconBox}>
                        <MapPin color={theme.colors.green} size={20} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <StyledText text={item.label || 'Home'} size={14} family="Montserrat_600SemiBold" colors={theme.colors.black} align="left" />
                        <StyledText text={`${item.street}, ${item.city}`} size={12} colors={theme.colors.gray} align="left" />
                        <StyledText text={item.state} size={12} colors={theme.colors.gray} align="left" />
                      </View>
                    </View>
                  }
                  second={
                    <Pressable 
                      onPress={() => removeAddressMutation.mutate(item.id)}
                      style={styles.trashBtn}
                    >
                      <Trash2 color={theme.colors.red} size={18} />
                    </Pressable>
                  }
                />
              </View>
            )}
            ListEmptyComponent={
              <View style={styles.empty}>
                <MapPin color={theme.colors.gray} size={48} style={{ marginBottom: 16 }} />
                <StyledText text="No saved addresses" size={16} colors={theme.colors.black} family="Montserrat_600SemiBold" />
                <StyledText text="You haven't saved any addresses yet." size={12} colors={theme.colors.gray} />
              </View>
            }
          />
        )}
      </View>
      
      <View style={styles.footer}>
        <Button 
          text="Add New Address" 
          action={() => {}} // TODO: Open address modal or navigate
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.lightwhite },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: theme.colors.lightwhite,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressCard: {
    backgroundColor: theme.colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  addressLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    paddingRight: 16,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.lightwhite,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trashBtn: {
    padding: 8,
    backgroundColor: theme.colors.lightred,
    borderRadius: 20,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },
  footer: {
    padding: 16,
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  }
});
