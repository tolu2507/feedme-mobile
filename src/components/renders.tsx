import { Image, Pressable, StyleSheet, View, Dimensions } from 'react-native';
import { theme } from '../constants/theme';
import StyledText from './styledtext';
import SpacebetweenView from './spacebetweencomponet';
import { PlusCircle } from 'lucide-react-native';
import { Product, Category } from '../interface/application/home';
import { Bundle } from '../interface/application/bundle';
import { Offers } from '../interface/application/order';
import ProgressBar from './progressbar';
// import Button from './button'; // TODO: integrate standard button if needed

const { width } = Dimensions.get('window');

export interface CategoryItem extends Category {
  action?: () => void;
}

export const CategoryRender = (item: CategoryItem) => (
  <Pressable onPress={item.action} style={styles.categ}>
    <Pressable
      onPress={item.action}
      style={[styles.container, styles.categorycontainer]}>
      {item.thumbnail?.url && (
        <Image
          resizeMode="contain"
          source={{ uri: item.thumbnail.url }}
          style={styles.img}
        />
      )}
    </Pressable>
    <StyledText
      text={item.title}
      size={10}
      align={'center'}
      colors={theme.colors.black}
      lineHeight={13}
      clicked={item.action}
    />
  </Pressable>
);

export interface ProductItem extends Product {
  action?: () => void;
}

export const Classics = (item: ProductItem) => (
  <Pressable onPress={item.action} style={styles.b}>
    <Pressable
      onPress={item.action}
      style={[styles.container, styles.classiccontainer]}>
      {item.images?.[0] && (
        <Image
          resizeMode="cover"
          source={{ uri: item.images[0] }}
          style={styles.img}
        />
      )}
    </Pressable>
    <StyledText
      text={item.name}
      size={12}
      align={'left'}
      colors={theme.colors.black}
      clicked={item.action}
    />
    <StyledText
      text={'From  N' + item.list_price}
      size={10}
      align={'left'}
      colors={theme.colors.black}
      clicked={item.action}
    />
  </Pressable>
);

export const BestSelling = (item: ProductItem) => (
  <Pressable onPress={item.action} style={[styles.container, styles.bs]}>
    <View style={styles.bestcontainer}>
      {item.images?.[0] && (
        <Image
          resizeMode="cover"
          source={{ uri: item.images[0] + '' }}
          style={styles.img}
        />
      )}
    </View>
    <View style={styles.contentPad}>
      <StyledText
        text={item.name}
        size={10}
        family="Montserrat_600SemiBold"
        align={'left'}
        colors={theme.colors.black}
        lineHeight={13}
        nol={1}
      />
      <View style={{ height: theme.spacing.sm }} />
      <SpacebetweenView
        first={
          <StyledText
            text={'N ' + item.list_price + ''}
            size={12}
            family="Montserrat_700Bold"
            align={'left'}
            colors={theme.colors.green}
          />
        }
        second={<PlusCircle color={theme.colors.green} size={20} />}
      />
    </View>
  </Pressable>
);

export interface BundlesItem extends Bundle {
  action?: () => void;
}

export const Bundles = (item: BundlesItem) => (
  <Pressable onPress={item.action} style={[styles.container, styles.bs]}>
    <View style={styles.bestcontainer}>
      {item.thumbnail_url && (
        <Image
          resizeMode="cover"
          source={{ uri: item.thumbnail_url + '' }}
          style={styles.img}
        />
      )}
    </View>
    <View style={styles.contentPad}>
      <StyledText
        text={item.name}
        size={12}
        family="Montserrat_600SemiBold"
        align={'left'}
        colors={theme.colors.black}
        lineHeight={18}
        nol={1}
      />
      <View style={{ height: theme.spacing.sm }} />
      <SpacebetweenView
        first={
          <StyledText
            text={'N ' + item.price + ''}
            size={12}
            family="Montserrat_700Bold"
            align={'left'}
            colors={theme.colors.green}
          />
        }
        second={<PlusCircle color={theme.colors.green} size={20} />}
      />
    </View>
  </Pressable>
);

export interface OfferItem extends Offers {
  action?: () => void;
}

export const Offer = (item: OfferItem) => (
  <Pressable onPress={item.action} style={[styles.container, styles.n]}>
    <View
      style={[
        styles.banner,
        {
          backgroundColor:
            item.status === 'active' ? theme.colors.lightgreen : theme.colors.lightred,
        },
      ]}>
      <StyledText
        text={item.status}
        size={12}
        family="Montserrat_600SemiBold"
        align={'center'}
        colors={item.status === 'active' ? theme.colors.green : theme.colors.red}
        lineHeight={14}
      />
    </View>
    <View style={styles.bestcontainers}>
      {item.image_url && (
        <Image
          resizeMode="cover"
          source={{ uri: item.image_url + '' }}
          style={styles.img}
        />
      )}
    </View>
    <View style={styles.contentPad}>
      <StyledText
        text={item.title}
        size={16}
        family="Montserrat_700Bold"
        align={'left'}
        colors={theme.colors.green}
        lineHeight={22}
      />
      <View style={{ height: theme.spacing.sm }} />
      <StyledText
        text={item.description}
        size={11}
        align={'left'}
        colors={theme.colors.gray}
        lineHeight={18}
        nol={3}
      />
      <View style={{ height: theme.spacing.md }} />
      <ProgressBar
        text={'In stock : ' + item.available_slots + '/' + item.total_slots}
        percent={Math.round((+item.available_slots / +item.total_slots) * 100)}
        colors={theme.colors.green}
      />
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  n: {
    width: width - 60,
    borderRadius: theme.radius.xl,
    backgroundColor: theme.colors.surface,
    ...theme.shadows.sm,
    overflow: 'hidden',
  },
  banner: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 60,
    zIndex: 20,
  },
  container: {
    backgroundColor: theme.colors.surface,
  },
  contentPad: {
    padding: theme.spacing.md,
  },
  categorycontainer: {
    borderRadius: theme.radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    width: 76,
    height: 76,
    backgroundColor: theme.colors.surface,
  },
  categ: {
    borderRadius: theme.radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 8,
    flex: 1,
  },
  classiccontainer: {
    borderRadius: theme.radius.md,
    width: 144,
    height: 125,
    overflow: 'hidden',
  },
  bestcontainer: {
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
  },
  bestcontainers: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  img: { width: '100%', height: '100%' },
  b: { gap: 6, backgroundColor: theme.colors.surface, padding: 10, borderRadius: theme.radius.md, ...theme.shadows.sm },
  bs: { 
    borderRadius: theme.radius.xl, 
    width: 160, 
    backgroundColor: theme.colors.surface,
    ...theme.shadows.sm,
    overflow: 'hidden',
    marginVertical: 4,
  },
});
