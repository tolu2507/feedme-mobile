import {StyleSheet, View} from 'react-native';
import StyledText from './styledtext';
import { theme as themeObj } from '../constants/theme';

const color = themeObj.colors;

export default function ProgressBar({
  text = '',
  percent,
  colors = color.black,
}: {
  text?: string;
  percent: number;
  colors?: string;
}) {
  return (
    <View style={styles.n}>
      {text && (
        <StyledText
          text={text}
          size={12}
          family={'Proxima Nova Alt Semibold'}
          align={'left'}
          colors={colors}
          lineHeight={18}
        />
      )}
      <View style={styles.percentage}>
        {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(it => (
          <View
            key={it}
            style={[
              styles.single,
              it <= percent && {
                backgroundColor: color.green,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  n: {gap: 6, flex: 1},
  percentage: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderRadius: 30,
    height: 4,
    backgroundColor: color.lightwhite,
    overflow: 'hidden',
  },
  single: {
    height: 4,
    flex: 1,
  },
});
