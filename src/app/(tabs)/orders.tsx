import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../constants/theme';
import StyledText from '../../components/styledtext';
import { useOrdersQuery } from '../../api/services/order-api';
import { useRouter } from 'expo-router';
import { Package, ChevronRight } from 'lucide-react-native';
import SpacebetweenView from '../../components/spacebetweencomponet';
import dayjs from 'dayjs';

export default function OrdersScreen() {
  const [activeTab, setActiveTab] = useState<'Active' | 'Past'>('Active');
  const { data: orders, isLoading } = useOrdersQuery();
  const router = useRouter();

  const ordersArray = Array.isArray(orders) ? orders : orders?.orders || orders?.data || [];
  
  // Mock splitting logic if real status isn't available
  const activeOrders = ordersArray.filter((o: any) => o.status !== 'Delivered') || [];
  const pastOrders = ordersArray.filter((o: any) => o.status === 'Delivered') || [];

  const displayData = activeTab === 'Active' ? activeOrders : pastOrders;

  const getStatusColor = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'delivered': return theme.colors.green;
      case 'cancelled': return theme.colors.red;
      case 'preparing': return theme.colors.gold;
      default: return theme.colors.black;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <StyledText 
          text="Order History" 
          size={16} 
          family="Proxima Nova Alt Bold" 
          colors={theme.colors.black} 
          align="left"
        />
        
        <View style={{ height: 24 }} />
        
        {/* Segmented Control */}
        <View style={styles.segmentedControl}>
          <Pressable 
            style={[styles.segment, activeTab === 'Active' && styles.segmentActive]}
            onPress={() => setActiveTab('Active')}
          >
            <StyledText 
              text="Active Orders" 
              size={12} 
              family="Proxima Nova Alt Semibold"
              colors={activeTab === 'Active' ? theme.colors.white : theme.colors.gray} 
            />
          </Pressable>
          <Pressable 
            style={[styles.segment, activeTab === 'Past' && styles.segmentActive]}
            onPress={() => setActiveTab('Past')}
          >
            <StyledText 
              text="Past Orders" 
              size={12} 
              family="Proxima Nova Alt Semibold"
              colors={activeTab === 'Past' ? theme.colors.white : theme.colors.gray} 
            />
          </Pressable>
        </View>
      </View>

      {isLoading ? (
        <View style={styles.center}>
          <StyledText text="Loading orders..." size={12} colors={theme.colors.gray} />
        </View>
      ) : (
        <FlatList
          data={displayData}
          keyExtractor={(item: any, i) => item.id?.toString() || i.toString()}
          contentContainerStyle={{ padding: 16, gap: 16 }}
          renderItem={({ item }) => {
            const orderIdStr = item.id ? item.id.toString() : '10294';
            const shortOrderId = orderIdStr.length > 5 ? orderIdStr.slice(-5).toUpperCase() : orderIdStr.toUpperCase();
            
            return (
              <Pressable 
                style={styles.orderCard}
                onPress={() => router.push(`/order/${item.id || 'mock_id'}`)}
              >
                <SpacebetweenView
                  first={
                    <View style={styles.orderLeft}>
                      <View style={styles.iconBox}>
                        <Package color={theme.colors.green} size={24} />
                      </View>
                      <View>
                        <StyledText text={`Order #${shortOrderId}`} size={16} family="Montserrat_500Medium" colors={theme.colors.black} align="left" />
                        <View style={{ height: 4 }} />
                        <StyledText text={dayjs(item.created_at || new Date()).format('MMM D, YYYY • h:mm A')} size={12} colors={theme.colors.gray} align="left" />
                      </View>
                    </View>
                  }
                  second={
                    <View style={{ alignItems: 'flex-end' }}>
                      <StyledText text={`N ${item.total_amount || '14,500'}`} size={16} family="Montserrat_500Medium" colors={theme.colors.black} />
                    <View style={{ height: 4 }} />
                    <View style={[styles.statusPill, { backgroundColor: getStatusColor(item.status || 'Preparing') + '20' }]}>
                      <StyledText text={item.status || 'Preparing'} size={10} family="Proxima Nova Alt Semibold" colors={getStatusColor(item.status || 'Preparing')} />
                    </View>
                  </View>
                }
              />
            </Pressable>
          );
        }}
        ListEmptyComponent={
            <View style={styles.center}>
              <StyledText text={`No ${activeTab.toLowerCase()} orders found.`} size={16} colors={theme.colors.black} />
              <View style={{ height: 8 }} />
              <StyledText text="When you place an order, it will appear here." size={14} colors={theme.colors.gray} />
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.lightwhite,
  },
  header: {
    padding: 16,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightwhite,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: theme.colors.lightwhite,
    borderRadius: 8,
    padding: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  segmentActive: {
    backgroundColor: theme.colors.green,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  orderCard: {
    backgroundColor: theme.colors.white,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.lightwhite,
  },
  orderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: theme.colors.green + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  }
});
