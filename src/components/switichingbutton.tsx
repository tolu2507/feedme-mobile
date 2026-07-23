import {Pressable, StyleSheet, View} from 'react-native';
import { theme as themeObj } from '../constants/theme';
import StyledText from './styledtext';

const color = themeObj.colors;

export default function SwitchingButton({
  data,
  setter,
  active,
}: {
  data: string[];
  setter: (val: string) => void;
  active: string;
}) {
  return (
    <View style={styles.container}>
      {data.map((it, i) => (
        <Pressable
          onPress={() => setter(it)}
          key={i}
          style={[styles.button, it === active && styles.active]}>
          <View>
            <StyledText
              clicked={() => setter(it)}
              text={it}
              size={14}
              lineHeight={20}
              family={'Proxima Nova Alt Regular'}
              align={'center'}
              colors={it === active ? color.white : color.gray}
            />
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: color.green,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    paddingHorizontal: 12,
  },
  active: {backgroundColor: color.green, borderRadius: 8},
});
