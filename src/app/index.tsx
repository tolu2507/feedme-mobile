import { useEffect, useRef } from 'react';
import { View, Animated, Easing } from 'react-native';
import { theme } from '../constants/theme';

export default function Index() {
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={{ backgroundColor: theme.colors.green, flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Animated.Text 
        style={{
          color: theme.colors.white, 
          fontFamily: 'Montserrat_700Bold', 
          fontSize: 48,
          opacity,
          transform: [{ scale }]
        }}
      >
        FeedMe
      </Animated.Text>
    </View>
  );
}
