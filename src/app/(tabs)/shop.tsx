import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { theme } from '../../constants/theme';
import StyledText from '../../components/styledtext';
import { useProductsByTag, useCategories } from '../../api/services/home-api';
import ItemWrapper from '../../components/itemwrapper';
import { CategoryRender, ProductItem } from '../../components/renders';
import { ProductModal } from '../../components/modals/ProductModal';
import { useRouter } from 'expo-router';

export default function ShopScreen() {
  const router = useRouter();
  const { data: categories } = useCategories();
  const { data: bestSeller } = useProductsByTag('best-seller');

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <ProductModal
        visible={!!selectedProduct}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <StyledText
          text="Categories"
          size={16}
          family="Proxima Nova Alt Semibold"
          align="left"
          colors={theme.colors.black}
          lineHeight={30}
        />
        <View style={styles.spacer} />
        
        {/* Render categories in a grid (4 columns) */}
        <View style={styles.gridContainer}>
          {(categories || []).map((cat:any) => (
            <View key={cat.id} style={styles.gridItem}>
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

        <View style={styles.spacer} />
        
        <ItemWrapper
          title="Best Selling 🔥"
          data={bestSeller || []}
          tag="best-seller"
          onProductPress={setSelectedProduct}
        />

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.white },
  scroll: { flex: 1, padding: 12, flexDirection: 'column' },
  spacer: { height: 16 },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  gridItem: {
    width: '25%', // 4 columns
    alignItems: 'center',
    marginBottom: 16,
  }
});
