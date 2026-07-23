import React, { useState, useRef, useEffect } from 'react';
import { Modal, View, StyleSheet, Pressable, Image, ScrollView, Dimensions, Animated, PanResponder } from 'react-native';
import { theme } from '../../constants/theme';
import StyledText from '../styledtext';
import Button from '../button';
import { X, Minus, Plus } from 'lucide-react-native';
import { ProductItem } from '../renders';
import Toast from 'react-native-toast-message';
import { useAddToCartMutation } from '../../api/services/cart-api';

const { height } = Dimensions.get('window');

interface ProductModalProps {
  visible: boolean;
  onClose: () => void;
  product: ProductItem | null;
}

export const ProductModal = ({ visible, onClose, product }: ProductModalProps) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const addToCartMutation = useAddToCartMutation();

  const panY = useRef(new Animated.Value(Dimensions.get('screen').height)).current;

  useEffect(() => {
    if (visible) {
      setIsExpanded(false);
      Animated.timing(panY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const closeBottomSheet = () => {
    Animated.timing(panY, {
      toValue: Dimensions.get('screen').height,
      duration: 300,
      useNativeDriver: true,
    }).start(() => onClose());
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dy: panY }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (e, gs) => {
        if (gs.dy > 100 || gs.vy > 1.5) {
          closeBottomSheet();
        } else {
          Animated.timing(panY, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  if (!product) return null;

  const hasOptions = product.options && product.options.length > 0;
  const currentPrice = hasOptions ? product.options![selectedOptionIndex].price : product.list_price;

  const handleAddToCart = () => {
    if (!product.id) return;
    
    addToCartMutation.mutate({
      productId: product.id,
      quantity,
      selectedOption: hasOptions ? product.options![selectedOptionIndex] : null,
    }, {
      onSuccess: () => {
        Toast.show({
          type: 'success',
          text1: 'Added to Cart',
          text2: `${quantity}x ${product.name} added to your cart.`,
        });
        setQuantity(1);
        setSelectedOptionIndex(0);
        closeBottomSheet();
      }
    });
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={closeBottomSheet}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={closeBottomSheet} />
        
        <Animated.View 
          style={[
            styles.sheet, 
            { 
              transform: [{ 
                translateY: panY.interpolate({
                  inputRange: [0, Dimensions.get('screen').height],
                  outputRange: [0, Dimensions.get('screen').height],
                  extrapolate: 'clamp'
                }) 
              }] 
            }
          ]}
        >
          {/* Draggable Handle */}
          <View style={styles.dragHandleContainer} {...panResponder.panHandlers}>
            <View style={styles.dragHandle} />
          </View>
          
          <Pressable onPress={closeBottomSheet} style={styles.closeBtn}>
            <X color={theme.colors.black} size={24} />
          </Pressable>

          <ScrollView style={styles.content} bounces={false}>
            {product.images?.[0] && (
              <Image
                source={{ uri: product.images[0] }}
                style={styles.mainImage}
                resizeMode="cover"
              />
            )}
            
            <View style={{ padding: 16 }}>
              <StyledText
                text={product.name || ''}
                size={14}
                family="Proxima Nova Alt Bold"
                colors={theme.colors.black}
                align="left"
              />
              <View style={{ height: 4 }} />
              <View>
                <StyledText
                  text={
                    product.description 
                      ? (product.description.length > 120 && !isExpanded 
                          ? `${product.description.substring(0, 120)}...` 
                          : product.description)
                      : "Delicious food ready for delivery."
                  }
                  size={12}
                  colors={theme.colors.gray}
                  align="left"
                  family="Montserrat_400Regular"
                />
                {product.description && product.description.length > 120 && (
                  <Pressable onPress={() => setIsExpanded(!isExpanded)} style={{ marginTop: 4 }}>
                    <StyledText
                      text={isExpanded ? "See less" : "See more"}
                      size={12}
                      colors={theme.colors.green}
                      family="Montserrat_600SemiBold"
                      align="left"
                    />
                  </Pressable>
                )}
              </View>

              <View style={{ height: 24 }} />

              {/* Options Selector */}
              {hasOptions && (
                <View style={styles.optionsContainer}>
                  <StyledText text="Available Options" size={14} family="Proxima Nova Alt Semibold" align="left" colors={theme.colors.black} />
                  <View style={{ height: 12 }} />
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.optionsList}>
                    {product.options!.map((opt, idx) => (
                      <Pressable
                        key={idx}
                        onPress={() => setSelectedOptionIndex(idx)}
                        style={[
                          styles.optionPill,
                          selectedOptionIndex === idx && styles.optionPillSelected
                        ]}
                      >
                        <StyledText 
                          text={opt.name} 
                          size={12} 
                          colors={selectedOptionIndex === idx ? theme.colors.white : theme.colors.black} 
                        />
                      </Pressable>
                    ))}
                  </ScrollView>
                  <View style={{ height: 24 }} />
                </View>
              )}

              <StyledText
                text={`N ${currentPrice || '0'}`}
                size={20}
                family="Proxima Nova Alt Bold"
                colors={theme.colors.green}
                align="left"
              />
            </View>
          </ScrollView>

          {/* Bottom Actions */}
          <View style={styles.footer}>
            <View style={styles.quantityControl}>
              <Pressable 
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                style={styles.qtyBtn}
              >
                <Minus color={theme.colors.black} size={16} />
              </Pressable>
              
              <StyledText text={quantity.toString()} size={16} family="Montserrat_600SemiBold" colors={theme.colors.black} />
              
              <Pressable 
                onPress={() => setQuantity(quantity + 1)}
                style={styles.qtyBtn}
              >
                <Plus color={theme.colors.black} size={16} />
              </Pressable>
            </View>

            <Button
              text="Add to cart"
              action={handleAddToCart}
              style={styles.addBtn}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)', // Much darker to avoid dark mode confusion
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
  },
  dragHandleContainer: {
    paddingVertical: 12,
    alignItems: 'center',
    width: '100%',
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.gray,
  },
  sheet: {
    height: height * 0.70, // Fixed height so it's always substantial
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    paddingBottom: 24,
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    padding: 4,
  },
  mainImage: {
    width: '100%',
    height: 250,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: theme.colors.green,
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 48,
    width: 100,
  },
  qtyBtn: {
    padding: 4,
  },
  addBtn: {
    flex: 1,
    backgroundColor: theme.colors.green,
    borderRadius: 8,
  },
  cartIconBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: theme.colors.lightwhite,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionsContainer: {
    marginBottom: 8,
  },
  optionsList: {
    gap: 12,
  },
  optionPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: theme.colors.lightwhite,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  optionPillSelected: {
    backgroundColor: theme.colors.green,
    borderColor: theme.colors.green,
  }
});
