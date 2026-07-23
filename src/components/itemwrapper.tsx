import { FlatList, StyleSheet, View, Dimensions } from 'react-native';
import SpacebetweenView from './spacebetweencomponet';
import StyledText from './styledtext';
import { theme } from '../constants/theme';
import {
  BestSelling,
  Bundles,
  BundlesItem,
  CategoryRender,
  Classics,
  Offer,
  OfferItem,
  ProductItem,
  CategoryItem
} from './renders';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export function pickRender(val: string, items: ProductItem) {
  switch (val) {
    case 'FeedMe Classics':
      return <Classics {...items} />;
    case 'Best Selling 🔥':
      return <BestSelling {...items} />;
    case 'You may also like':
      return <BestSelling {...items} />;
    default:
      return <BestSelling {...items} />;
  }
}

export default function ItemWrapper({
  title,
  data = [],
  tag,
  categories = [],
  bundles = [],
  offers = [],
  onProductPress,
}: {
  title: string;
  data?: ProductItem[];
  tag?: string;
  categories?: CategoryItem[];
  bundles?: BundlesItem[];
  offers?: OfferItem[];
  onProductPress?: (item: any) => void;
}) {
  const router = useRouter();

  let targetData: any[] = [];
  if (title === 'Categories') targetData = categories || [];
  else if (title === 'Offers') targetData = offers || [];
  else if (title === 'Bundles') targetData = bundles || [];
  else targetData = data || [];

  if (targetData.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <SpacebetweenView
        first={
          <StyledText
            text={title}
            size={14}
            family="Montserrat_700Bold"
            align={'left'}
            colors={theme.colors.black}
            lineHeight={28}
          />
        }
        second={
          <StyledText
            text={'View all'}
            size={11}
            align={'right'}
            colors={theme.colors.gold}
            lineHeight={24}
            clicked={() => {
              if (title === 'Categories') {
                router.push('/(tabs)/shop');
              } else if (tag) {
                router.push({ pathname: '/explore/[tag]', params: { tag } });
              }
            }}
          />
        }
      />
      {title === 'Categories' ? (
        <FlatList
          data={targetData}
          renderItem={({ item }) => (
            <CategoryRender 
              {...item} 
              action={() => {
                const tag = item.slug || item.title || item.name;
                if (tag) router.push({ pathname: '/explore/[tag]', params: { tag } });
              }} 
            />
          )}
          horizontal
          contentContainerStyle={styles.flex}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          ListEmptyComponent={
            <View style={styles.empty}>
              {[1, 2, 3, 4, 5].map(it => (
                <View key={it} style={styles.circle} />
              ))}
            </View>
          }
        />
      ) : title === 'Offers' ? (
        <FlatList
          data={offers}
          renderItem={({ item }) => <Offer {...item} action={() => onProductPress?.(item)} />}
          horizontal
          contentContainerStyle={styles.flex}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          ListEmptyComponent={
            <View style={styles.empty}>
              {[1, 2, 3].map(it => (
                <View key={it} style={styles.emp} />
              ))}
            </View>
          }
        />
      ) : title === 'Bundles' ? (
        <FlatList
          data={bundles}
          renderItem={({ item }) => <Bundles {...item} action={() => onProductPress?.(item)} />}
          horizontal
          contentContainerStyle={styles.flex}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          ListEmptyComponent={
            <View style={styles.empty}>
              {[1, 2, 3, 4, 5].map(it => (
                <View key={it} style={styles.circle} />
              ))}
            </View>
          }
        />
      ) : (
        <FlatList
          data={data}
          renderItem={({ item }) => pickRender(title, { ...item, action: () => onProductPress?.(item) })}
          horizontal
          contentContainerStyle={styles.flex}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          ListEmptyComponent={
            <View style={styles.empty}>
              {[1, 2, 3].map(it => (
                <View key={it} style={styles.emp} />
              ))}
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    width: '100%',
    marginTop: 14,
  },
  flex: { gap: 14 },
  empty: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 12,
    width: width - 24,
    flexDirection: 'row',
    gap: 8,
  },
  emp: {
    flex: 1,
    backgroundColor: theme.colors.lightwhite,
    height: 110,
    borderRadius: 10,
  },
  circle: {
    width: 80,
    backgroundColor: theme.colors.lightwhite,
    height: 80,
    borderRadius: 100,
  },
});
