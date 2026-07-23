import { View, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../constants/theme';
import StyledText from '../../components/styledtext';
import { ChevronLeft } from 'lucide-react-native';
import { useProductsByTag, useBundlesQuery, useCategoryProductsQuery } from '../../api/services/home-api';
import { useOffersQuery } from '../../api/services/order-api';
import { ProductItem } from '../../components/renders';
import { ProductModal } from '../../components/modals/ProductModal';
import { useState } from 'react';
import SpacebetweenView from '../../components/spacebetweencomponet';
import { Product } from '../../interface/application/home';
import { Bundle } from '../../interface/application/bundle';
import { Offers } from '../../interface/application/order';

export default function ExplorerScreen() {
  const { tag, title, isCategory } = useLocalSearchParams();
  const router = useRouter();
  
  const displayTitle = typeof title === 'string' ? title : typeof tag === 'string' 
    ? tag.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
    : 'Explore';

  const isCategoryQuery = isCategory === 'true';
  const isOffers = tag === 'offers';
  const isBundles = tag === 'bundles';

  const { data: productsByTag, isLoading: isLoadingProducts } = useProductsByTag(!isCategoryQuery && typeof tag === 'string' && tag !== 'offers' && tag !== 'bundles' ? tag : '');
  const { data: productsByCat, isLoading: isLoadingCatProducts } = useCategoryProductsQuery(isCategoryQuery && typeof tag === 'string' ? tag : '');
  const { data: offers, isLoading: isLoadingOffers } = useOffersQuery();
  const { data: bundles, isLoading: isLoadingBundles } = useBundlesQuery();
  
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(10);
  
  const rawProducts = isCategoryQuery ? productsByCat : productsByTag;
  const isLoading = isOffers ? isLoadingOffers : isBundles ? isLoadingBundles : isCategoryQuery ? isLoadingCatProducts : isLoadingProducts;

  const paginatedProducts = (rawProducts || []).slice(0, visibleLimit);
  console.log('paginatedProducts', paginatedProducts);

  return (
    <SafeAreaView style={styles.container}>
      {selectedProduct && (
        <ProductModal
          visible={!!selectedProduct}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* TODO: Add BundleModal and OfferModal when they are created, for now use standard view or ignore modal for them if not clicked */}

      <SpacebetweenView
        first={
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <ChevronLeft color={theme.colors.black} size={28} />
            <StyledText text={displayTitle} size={16} family="Montserrat_700Bold" colors={theme.colors.black} />
          </Pressable>
        }
        second={<View />}
      />

      {isLoading ? (
        <View style={styles.center}>
          <StyledText text="Loading..." size={14} colors={theme.colors.gray} />
        </View>
      ) : isOffers ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          numColumns={2}
          data={offers || []}
          contentContainerStyle={{ gap: theme.spacing.md }}
          renderItem={({ item }: { item: Offers }) => (
            <View style={styles.k}>
              <Pressable style={{ width: '100%', gap: theme.spacing.sm }}>
                <Pressable style={{ height: 120, width: '100%' }}>
                  <Image resizeMode="cover" source={{ uri: item.image_url }} style={{ height: '100%', width: '100%', borderRadius: theme.radius.md }} />
                </Pressable>
                <StyledText text={item.title} size={15} family="Montserrat_600SemiBold" align="left" colors={theme.colors.black} />
                <StyledText text={`${item.available_slots}/${item.total_slots}`} size={11} family="Montserrat_500Medium" align="left" colors={theme.colors.gray} lineHeight={16} />
                <StyledText text={'From  N ' + item.price_per_slot} size={14} family="Montserrat_700Bold" align="left" colors={theme.colors.green} />
              </Pressable>
            </View>
          )}
          keyExtractor={it => it.id + ''}
        />
      ) : isBundles ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: theme.spacing.md }}
          numColumns={2}
          data={bundles || []}
          renderItem={({ item }: { item: Bundle }) => (
            <View style={styles.k}>
              <Pressable style={{ width: '100%', gap: theme.spacing.sm }}>
                <Pressable style={{ height: 120, width: '100%' }}>
                  <Image resizeMode="cover" source={{ uri: item.thumbnail_url }} style={{ height: '100%', width: '100%', borderRadius: theme.radius.md }} />
                </Pressable>
                <StyledText text={item.name} size={15} family="Montserrat_600SemiBold" align="left" colors={theme.colors.black} />
                <StyledText text={item.stock_status} size={11} family="Montserrat_500Medium" align="left" colors={theme.colors.gray} lineHeight={16} />
                <StyledText text={'From  N ' + item.price} size={14} family="Montserrat_700Bold" align="left" colors={theme.colors.green} />
              </Pressable>
            </View>
          )}
          keyExtractor={it => it.id + ''}
        />
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          numColumns={2}
          data={paginatedProducts}
          contentContainerStyle={{ gap: theme.spacing.md }}
          renderItem={({ item }: { item: Product }) => (
            <View style={styles.k}>
              <Pressable
                onPress={() => setSelectedProduct(item)}
                style={{ width: '100%', gap: theme.spacing.sm }}
              >
                <Pressable onPress={() => setSelectedProduct(item)} style={{ height: 120, width: '100%' }}>
                  <Image resizeMode="cover" source={{ uri: item.images[0] }} style={{ height: '100%', width: '100%', borderRadius: theme.radius.md }} />
                </Pressable>
                <StyledText text={item.name} size={15} family="Montserrat_600SemiBold" align="left" colors={theme.colors.black} />
                <StyledText text={item.description} size={11} family="Montserrat_500Medium" align="left" colors={theme.colors.gray} lineHeight={16} nol={2} />
                <StyledText text={'From  N ' + item.list_price} size={14} family="Montserrat_700Bold" align="left" colors={theme.colors.green} />
              </Pressable>
            </View>
          )}
          keyExtractor={it => it.id + ''}
          onEndReached={() => setVisibleLimit(prev => prev + 10)}
          onEndReachedThreshold={0.5}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.lightwhite,
    padding: theme.spacing.md,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  k: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    marginRight: 10,
    ...theme.shadows.sm,
  },
});
