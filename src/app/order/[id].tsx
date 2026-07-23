import { View, StyleSheet, ScrollView, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { theme } from '../../constants/theme';
import StyledText from '../../components/styledtext';
import SpacebetweenView from '../../components/spacebetweencomponet';
import { ChevronLeft, CheckCircle2, Clock, Truck, Home } from 'lucide-react-native';
import { useOrdersQuery } from '../../api/services/order-api';

const { width } = Dimensions.get('window');

export default function OrderTrackingScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const { data: ordersData, isLoading } = useOrdersQuery();
  const ordersArray = Array.isArray(ordersData) ? ordersData : ordersData?.orders || ordersData?.data || [];
  
  const rawOrder = ordersArray.find((o: any) => o.id === id) || ordersArray[0];

  const orderIdStr = rawOrder?.id ? rawOrder.id.toString() : 'mock_id';
  const shortOrderId = orderIdStr.length > 5 ? orderIdStr.slice(-5).toUpperCase() : orderIdStr.toUpperCase();

  const order = {
    id: shortOrderId,
    status: rawOrder?.status || 'Preparing',
    date: rawOrder?.created_at || new Date(),
    total: rawOrder?.total_amount || rawOrder?.price || '0',
    items: rawOrder?.items || rawOrder?.cart?.items || [
      { name: 'Loading item...', quantity: 1, price: '0' }
    ]
  };

  const getStatusIndex = (status: string) => {
    const s = status.toLowerCase();
    if (s === 'placed' || s === 'pending') return 0;
    if (s === 'preparing') return 1;
    if (s === 'out for delivery') return 2;
    if (s === 'delivered') return 3;
    return 1;
  };

  const currentIndex = getStatusIndex(order.status);

  const statuses = [
    { title: 'Order Placed', icon: CheckCircle2, state: 'completed' },
    { title: 'Preparing', icon: Clock, state: 'current' },
    { title: 'Out for Delivery', icon: Truck, state: 'pending' },
    { title: 'Delivered', icon: Home, state: 'pending' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <SpacebetweenView
        first={
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <ChevronLeft color={theme.colors.black} size={28} />
            <StyledText text={`Order #${order.id}`} size={16} family="Proxima Nova Alt Bold" colors={theme.colors.black} />
          </Pressable>
        }
        second={<View />}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16 }}>
        {/* Tracker */}
        <View style={styles.trackerCard}>
          <StyledText text="Track Order" size={16} family="Proxima Nova Alt Semibold" align="left" colors={theme.colors.black} />
          <View style={{ height: 24 }} />
          
          <View style={styles.timeline}>
            {statuses.map((step, index) => {
              const Icon = step.icon;
              const state = index < currentIndex ? 'completed' : index === currentIndex ? 'current' : 'pending';
              const color = state === 'pending' ? theme.colors.gray : theme.colors.green;
              return (
                <View key={step.title} style={styles.timelineStep}>
                  <View style={styles.iconContainer}>
                    <Icon color={color} size={24} />
                    {index !== statuses.length - 1 && (
                      <View style={[styles.timelineLine, { backgroundColor: state === 'completed' ? theme.colors.green : theme.colors.lightwhite }]} />
                    )}
                  </View>
                  <View style={styles.stepText}>
                    <StyledText 
                      text={step.title} 
                      size={14} 
                      family="Proxima Nova Alt Semibold" 
                      colors={state === 'pending' ? theme.colors.gray : theme.colors.black} 
                      align="left" 
                    />
                    {state === 'current' && (
                      <StyledText text={step.title === 'Delivered' ? 'Your food has arrived!' : 'Order is in progress.'} size={12} colors={theme.colors.gray} align="left" />
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View style={{ height: 16 }} />

        {/* Order Details */}
        <View style={styles.detailsCard}>
          <StyledText text="Order Details" size={16} family="Proxima Nova Alt Semibold" align="left" colors={theme.colors.black} />
          <View style={{ height: 16 }} />
          
          {order.items.map((item: any, i: number) => (
            <View key={i} style={styles.itemRow}>
              <View style={styles.itemQty}>
                <StyledText text={`${item.quantity || item.qty || 1}x`} size={14} colors={theme.colors.green} />
              </View>
              <View style={{ flex: 1 }}>
                <StyledText text={item.name || item.product?.name || 'Product'} size={14} colors={theme.colors.black} align="left" />
              </View>
              <StyledText text={`N ${item.price || item.product?.price || 0}`} size={14} colors={theme.colors.black} />
            </View>
          ))}
          
          <View style={styles.divider} />
          
          <SpacebetweenView
            first={<StyledText text="Total" size={16} family="Proxima Nova Alt Bold" colors={theme.colors.black} />}
            second={<StyledText text={`N ${order.total}`} size={16} family="Proxima Nova Alt Bold" colors={theme.colors.green} />}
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
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  trackerCard: {
    backgroundColor: theme.colors.white,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.lightwhite,
  },
  timeline: {
    paddingLeft: 8,
  },
  timelineStep: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  iconContainer: {
    alignItems: 'center',
    marginRight: 16,
    width: 24,
  },
  timelineLine: {
    width: 2,
    height: 32,
    position: 'absolute',
    top: 28,
    zIndex: -1,
  },
  stepText: {
    flex: 1,
    paddingTop: 2,
  },
  detailsCard: {
    backgroundColor: theme.colors.white,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.lightwhite,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  itemQty: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.lightwhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.lightwhite,
    marginVertical: 16,
  }
});
