import { StyleSheet, ScrollView, View, Pressable, ActivityIndicator, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { theme } from '../../constants/theme';
import { Input } from '../../components/input';
import SpacebetweenView from '../../components/spacebetweencomponet';
import ItemWrapper from '../../components/itemwrapper';
import StyledText from '../../components/styledtext';
import { useProductsByTag, useCategories, useBanners, useBundlesQuery } from '../../api/services/home-api';
import { useOffersQuery } from '../../api/services/order-api';
import { ShoppingCart, Search, MapPin, ChevronDown } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { LocationModal } from '../../components/modals/LocationModal';
import { ProductModal } from '../../components/modals/ProductModal';
import { useLocationStore } from '../../lib/stores/location-store';
import { useCartQuery } from '../../api/services/cart-api';
import Banner from '../../components/banner';
import { BestSelling, CategoryRender } from '../../components/renders';
import { Image } from 'react-native';

const Spacer = () => <View style={{ height: theme.spacing.lg }} />;

export default function HomeScreen() {
  const router = useRouter();
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const selectedLocation = useLocationStore((state) => state.selectedLocation);
  
  // Use Tanstack Query Hooks
  const { data: categories, isLoading: isLoadingCats } = useCategories();
  const { data: banner, isLoading: isLoadingBanner } = useBanners();
  const { data: bundles, isLoading: isLoadingBundles } = useBundlesQuery();
  const { data: offers, isLoading: isLoadingOffers } = useOffersQuery();
  const { data: cartItems } = useCartQuery();
  
  const { data: todaysDeal } = useProductsByTag('todays-deal');
  const { data: newArrival } = useProductsByTag('new-arrival');
  const { data: trending } = useProductsByTag('trending');
  const { data: bestSeller } = useProductsByTag('best-seller');
  const { data: freshVegetables } = useProductsByTag('fresh-vegetables');
  const { data: freshFruits } = useProductsByTag('fresh-fruits');

  const isScreenLoading = isLoadingCats || isLoadingBanner || isLoadingBundles || isLoadingOffers;

  const forYouProducts = [
    ...(todaysDeal || []),
    ...(newArrival || []),
    ...(trending || []),
    ...(bestSeller || []),
    ...(freshVegetables || []),
    ...(freshFruits || [])
  ];

  const uniqueProducts = Array.from(new Map(forYouProducts.map(item => [item.id, item])).values());

  const chunkedCategories = [];
  if (categories) {
    for (let i = 0; i < categories.length; i += 2) {
      chunkedCategories.push(categories.slice(i, i + 2));
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <LocationModal 
        visible={showLocationModal} 
        onClose={() => setShowLocationModal(false)} 
      />
      <ProductModal
        visible={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />
      {/* STICKY HEADER */}
      <View style={styles.stickyHeader}>
        <SpacebetweenView
          first={
            <Pressable 
              style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, paddingVertical: theme.spacing.sm, paddingRight: theme.spacing.md }}
              onPress={() => setShowLocationModal(true)}
            >
              <MapPin color={theme.colors.green} size={20} />
              <StyledText 
                text={selectedLocation ? `📍 ${selectedLocation}` : "Deliver to"} 
                size={11} 
                family={selectedLocation ? "Montserrat_600SemiBold" : "Montserrat_500Medium"}
                colors={theme.colors.black} 
                clicked={() => setShowLocationModal(true)}
              />
              <ChevronDown color={theme.colors.gray} size={16} />
            </Pressable>
          }
          second={
            <Pressable onPress={() => router.push('/(tabs)/cart')} style={{ padding: theme.spacing.sm }}>
              <View style={{ position: 'relative' }}>
                <ShoppingCart color={theme.colors.green} size={20} />
                {cartItems && cartItems.length > 0 && (
                  <View style={styles.badge}>
                    <StyledText text={cartItems.length.toString()} size={8} family="Montserrat_700Bold" colors={theme.colors.white} />
                  </View>
                )}
              </View>
            </Pressable>
          }
        />
        <View style={{ height: theme.spacing.md }} />
        <View style={styles.searchContainer}>
          <Input
            item={{
              value: '',
              onChange: () => {},
              placeholder: 'I am your personal shopping AI...',
            }}
            right={<Search color={theme.colors.gray} size={20} />}
            inputstyle={{ backgroundColor: theme.colors.surface, borderWidth:1, borderRadius: theme.radius.xl, height: 50, borderColor: theme.colors.lightwhite }}
          />
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Spacer />
        {isScreenLoading && (
          <View style={{ padding: 40, alignItems: 'center' }}>
            <ActivityIndicator size="large" color={theme.colors.green} />
            <StyledText text="Loading fresh finds..." size={12} colors={theme.colors.gray} family="Montserrat_500Medium" />
          </View>
        )}
        
        <Banner banner={banner || []} />
        <Spacer />

        {/* BENTO GRID CATEGORIES */}
        {categories && categories.length > 0 && (
          <View style={styles.sectionContainer}>
            <SpacebetweenView
              first={<StyledText text="Categories" size={14} family="Montserrat_700Bold" colors={theme.colors.black} />}
              second={<StyledText text="View all" size={11} colors={theme.colors.gold} clicked={() => router.push('/(tabs)/shop')} />}
            />
            <View style={{ height: 14 }} />
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={chunkedCategories}
              renderItem={({ item: columnItems }) => (
                <View style={{ flexDirection: 'column', gap: 16, marginRight: 16 }}>
                  {columnItems.map((cat: any, idx: number) => (
                    <View key={idx} style={{ width: 80 }}>
                      <CategoryRender 
                        {...cat} 
                        action={() => {
                          const tag = cat.id;
                          if (tag) router.push({ pathname: '/explore/[tag]', params: { tag, title: cat.title, isCategory: 'true' } });
                        }} 
                      />
                    </View>
                  ))}
                </View>
              )}
              keyExtractor={(_, index) => index.toString()}
            />
          </View>
        )}
        <Spacer />

        {/* Offers Section */}
        <ItemWrapper
          title="Offers"
          offers={offers || []}
          tag="offers"
          onProductPress={setSelectedProduct}
        />
        <Spacer />

        {/* Bundles Section */}
        <ItemWrapper
          title="Bundles"
          bundles={bundles || []}
          tag="bundles"
          onProductPress={setSelectedProduct}
        />
        <Spacer />

        {/* UNIFIED FOR YOU GRID */}
        {uniqueProducts.length > 0 && (
          <View style={styles.sectionContainer}>
            <StyledText text="For You" size={14} family="Montserrat_700Bold" colors={theme.colors.black} align="left" />
            <View style={{ height: 14 }} />
            <View style={styles.productGrid}>
              {uniqueProducts.map((prod, i) => (
                <View key={i} style={styles.gridItem}>
                  <BestSelling {...prod} action={() => setSelectedProduct(prod)} />
                </View>
              ))}
            </View>
          </View>
        )}
        
        <Spacer />
        <Spacer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.lightwhite },
  scroll: { flex: 1, paddingHorizontal: theme.spacing.md },
  searchContainer: {
    ...theme.shadows.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
  },
  badge: {
    position: 'absolute',
    right: -8,
    top: -8,
    backgroundColor: theme.colors.gold,
    borderRadius: 12,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.white,
  },
  stickyHeader: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.lightwhite,
    zIndex: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightwhite,
  },
  sectionContainer: {
    width: '100%',
  },
  categoriesGrid: {
    height: 220,
    flexDirection: 'column',
    flexWrap: 'wrap',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: 16,
  }
});
