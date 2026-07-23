import { Pressable, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { theme } from '../constants/theme';
import { ReactNode } from 'react';
import { RFValue } from 'react-native-responsive-fontsize';

export default function Button({
  text,
  style,
  action,
  textStyle,
  disabled = false,
  icon,
  loading = false,
}: {
  text: string;
  style?: any;
  action: () => void;
  textStyle?: any;
  disabled?: boolean;
  icon?: ReactNode;
  loading?: boolean;
}) {
  return (
    <Pressable
      disabled={loading ? true : disabled}
      onPress={action}
      style={({ pressed }) => [
        styles.button,
        style && style,
        loading && { backgroundColor: theme.colors.lightwhite },
        pressed && { backgroundColor: theme.colors.lightwhite },
      ]}>
      {loading && <ActivityIndicator size={20} color={theme.colors.white} />}
      {icon && icon}
      <Text
        allowFontScaling
        style={[
          {
            color: theme.colors.white,
            fontSize: RFValue(14),
            fontFamily: 'Montserrat_600SemiBold',
          },
          textStyle && textStyle,
        ]}>
        {text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: theme.colors.black,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});
