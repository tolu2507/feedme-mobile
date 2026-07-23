import { View, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../constants/theme';
import StyledText from '../../components/styledtext';
import { useAuthStore } from '../../lib/stores/auth-store';
import { useRouter } from 'expo-router';
import { User, Package, MapPin, Wallet, HeadphonesIcon, LogOut, ChevronRight } from 'lucide-react-native';
import { useWalletQuery } from '../../api/services/wallet-api';
import Toast from 'react-native-toast-message';

export default function AccountScreen() {
  const email = useAuthStore((state) => state.userEmail);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();

  const { data: walletData, isLoading: isLoadingWallet } = useWalletQuery();

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/signin');
  };

  const handleNotImplemented = (feature: string) => {
    Toast.show({
      type: 'info',
      text1: 'Coming Soon',
      text2: `${feature} will be available in the next update.`,
    });
  };

  const ActionRow = ({ icon: Icon, title, sub, onPress, isDestructive = false }: any) => (
    <Pressable style={styles.actionRow} onPress={onPress}>
      <View style={styles.actionLeft}>
        <View style={[styles.iconWrapper, isDestructive && { backgroundColor: theme.colors.lightred }]}>
          <Icon color={isDestructive ? theme.colors.red : theme.colors.black} size={20} />
        </View>
        <View>
          <StyledText 
            text={title} 
            size={16} 
            family="Proxima Nova Alt Semibold" 
            colors={isDestructive ? theme.colors.red : theme.colors.black} 
            align="left" 
          />
          {sub && <StyledText text={sub} size={14} colors={theme.colors.gray} align="left" />}
        </View>
      </View>
      {!isDestructive && <ChevronRight color={theme.colors.gray} size={20} />}
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Profile */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <User color={theme.colors.white} size={40} />
          </View>
          <View style={{ height: 16 }} />
          <StyledText 
            text="User Profile" 
            size={24} 
            family="Proxima Nova Alt Bold" 
            colors={theme.colors.black} 
          />
          <StyledText 
            text={email || "john@example.com"} 
            size={14} 
            colors={theme.colors.gray} 
          />
        </View>

        <View style={{ height: 32 }} />

        {/* Action List */}
        <View style={styles.card}>
          <ActionRow 
            icon={Package} 
            title="Order History" 
            onPress={() => router.push('/(tabs)/orders')} 
          />
          <View style={styles.divider} />
          <ActionRow 
            icon={MapPin} 
            title="Saved Addresses" 
            onPress={() => router.push('/addresses')} 
          />
          <View style={styles.divider} />
          <ActionRow 
            icon={Wallet} 
            title="Wallet Balance" 
            sub={isLoadingWallet ? "Loading..." : `N ${walletData?.balance || '0.00'}`}
            onPress={() => router.push('/wallet')} 
          />
        </View>

        <View style={{ height: 24 }} />

        <View style={styles.card}>
          <ActionRow 
            icon={User} 
            title="Edit Profile" 
            onPress={() => router.push('/edit-profile')} 
          />
          <View style={styles.divider} />
          <ActionRow 
            icon={HeadphonesIcon} 
            title="Help & Support" 
            onPress={() => router.push('/support')} 
          />
          <View style={styles.divider} />
          <ActionRow 
            icon={LogOut} 
            title="Sign Out" 
            onPress={handleLogout} 
            isDestructive
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.lightwhite,
  },
  header: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 24,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightwhite,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: theme.colors.white,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.lightwhite,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.lightwhite,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.lightwhite,
    marginLeft: 64, // Aligns with the text
  },
});
