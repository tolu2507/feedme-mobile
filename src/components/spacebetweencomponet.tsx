import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

export default function SpacebetweenView({
  first,
  second,
}: {
  first: ReactNode;
  second: ReactNode;
}) {
  return (
    <View style={styles.spacebetween}>
      <View style={{ flex: 1 }}>{first}</View>
      <View>{second}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  spacebetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
    width: '100%',
  },
});
