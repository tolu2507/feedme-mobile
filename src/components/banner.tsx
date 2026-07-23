import { Image, StyleSheet, View } from 'react-native';
import { Banners } from '../interface/application/home';
import { useState, useEffect } from 'react';
import { theme } from '../constants/theme';

export default function Banner({ banner }: { banner: Banners[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Only set up interval if there are banners
    if (banner && banner.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex(prevIndex => (prevIndex + 1) % banner.length);
      }, 5000); // 5 seconds

      // Cleanup interval on component unmount
      return () => clearInterval(interval);
    }
  }, [banner]);

  if (!banner || banner.length === 0) {
    return <View style={styles.container} />;
  }

  const currentBanner = banner[currentIndex] || ({} as Banners);

  return (
    <Image
      source={{ uri: currentBanner.image_url + '' }}
      resizeMode="cover"
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 12,
    height: 150,
    overflow: 'hidden',
    backgroundColor: theme.colors.lightwhite,
  },
});
