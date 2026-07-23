import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';
import StyledText from '../components/styledtext';
import { useWalletQuery, useTransactionsQuery } from '../api/services/wallet-api';
import { ArrowLeft, ArrowDownRight, ArrowUpRight, Download } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import dayjs from 'dayjs';
import SpacebetweenView from '../components/spacebetweencomponet';
import Toast from 'react-native-toast-message';

export default function WalletScreen() {
  const router = useRouter();
  const { data: walletData, isLoading: isLoadingWallet } = useWalletQuery();
  const { data: transactionsData, isLoading: isLoadingTransactions } = useTransactionsQuery();

  const handleDownload = () => {
    Toast.show({
      type: 'info',
      text1: 'Downloading Receipt',
      text2: 'Your transaction receipt is downloading.',
    });
  };

  const transactions = Array.isArray(transactionsData) ? transactionsData : transactionsData?.data || [];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft color={theme.colors.black} size={24} />
        </Pressable>
        <StyledText text="Wallet" size={16} family="Proxima Nova Alt Bold" colors={theme.colors.black} />
        <View style={{ width: 40 }} />
      </View>

      {/* Balance Card */}
      <View style={styles.cardContainer}>
        <View style={styles.balanceCard}>
          <StyledText text="Total Balance" size={12} colors={theme.colors.white} family="Montserrat_500Medium" />
          <View style={{ height: 8 }} />
          <StyledText 
            text={`N ${isLoadingWallet ? '---' : walletData?.balance || '0.00'}`} 
            size={32} 
            colors={theme.colors.white} 
            family="Montserrat_700Bold" 
          />
        </View>
      </View>

      {/* Transactions List */}
      <View style={styles.transactionsWrapper}>
        <StyledText text="Recent Transactions" size={16} family="Proxima Nova Alt Semibold" align="left" colors={theme.colors.black} />
        <View style={{ height: 16 }} />

        {isLoadingTransactions ? (
          <StyledText text="Loading transactions..." size={12} colors={theme.colors.gray} />
        ) : (
          <FlatList
            data={transactions}
            keyExtractor={(item: any, i) => item.id?.toString() || i.toString()}
            renderItem={({ item }) => {
              const isCredit = item.type === 'credit' || item.amount > 0;
              return (
                <View style={styles.txRow}>
                  <SpacebetweenView
                    first={
                      <View style={styles.txLeft}>
                        <View style={[styles.iconBox, { backgroundColor: isCredit ? theme.colors.lightgreen : theme.colors.lightred }]}>
                          {isCredit ? (
                            <ArrowDownRight color={theme.colors.green} size={20} />
                          ) : (
                            <ArrowUpRight color={theme.colors.red} size={20} />
                          )}
                        </View>
                        <View>
                          <StyledText text={item.description || 'Transaction'} size={12} family="Montserrat_600SemiBold" colors={theme.colors.black} align="left" />
                          <StyledText text={dayjs(item.created_at || new Date()).format('MMM D, YYYY')} size={10} colors={theme.colors.gray} align="left" />
                        </View>
                      </View>
                    }
                    second={
                      <View style={{ alignItems: 'flex-end' }}>
                        <StyledText 
                          text={`${isCredit ? '+' : '-'} N${Math.abs(item.amount || 0)}`} 
                          size={12} 
                          family="Montserrat_700Bold" 
                          colors={isCredit ? theme.colors.green : theme.colors.red} 
                        />
                        <Pressable onPress={handleDownload} style={styles.downloadBtn}>
                          <Download color={theme.colors.gray} size={12} />
                          <StyledText text="Receipt" size={10} colors={theme.colors.gray} />
                        </Pressable>
                      </View>
                    }
                  />
                </View>
              );
            }}
            ListEmptyComponent={
              <View style={styles.empty}>
                <StyledText text="No recent transactions" size={12} colors={theme.colors.gray} />
              </View>
            }
          />
        )}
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
  cardContainer: {
    padding: 16,
  },
  balanceCard: {
    backgroundColor: theme.colors.green,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  transactionsWrapper: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  txRow: {
    marginBottom: 20,
  },
  txLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
    padding: 4,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 40,
  }
});
