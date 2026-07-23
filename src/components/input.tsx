import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { ReactNode, useState } from 'react';
import StyledText from './styledtext';
import { theme } from '../constants/theme';

export const Input = ({
  item,
  action,
  left,
  right,
  inputstyle,
  password,
  errorMessage,
  editable,
}: {
  item: {
    isNumber?: boolean;
    isButton?: boolean;
    value: string;
    onChange: (val: string) => void;
    error?: boolean;
    text?: string;
    placeholder?: string;
    keyboardType?: import('react-native').KeyboardTypeOptions;
  };
  action?: () => void;
  left?: ReactNode;
  right?: ReactNode;
  inputstyle?: any;
  password?: boolean;
  errorMessage?: string;
  editable?: boolean;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { text, isNumber, value, onChange, error } = item;
  
  const ng = 'ng'; 
  
  return (
    <Pressable
      onPress={item.isNumber ? action : item.isButton ? action : () => {}}
      style={styles.container}>
      {text && (
        <StyledText
          align="left"
          size={12}
          lineHeight={20}
          colors={theme.colors.black}
          text={text}
        />
      )}
      <View
        style={[
          styles.inputcontainer,
          inputstyle && inputstyle,
          (error || errorMessage)
            ? { borderColor: theme.colors.red }
            : isFocused
            ? { borderColor: theme.colors.green }
            : {},
        ]}>
        {isNumber && (
          <Pressable onPress={action} style={styles.number}>
            <Image
              alt="numcountry"
              style={styles.image}
              source={{ uri: `https://flagcdn.com/w40/${ng}.png` }}
            />
          </Pressable>
        )}
        {left && left}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={item.placeholder || 'Enter your ' + text}
          placeholderTextColor={theme.colors.gray}
          editable={editable !== undefined ? editable : !item.isButton}
          keyboardType={item.keyboardType || (isNumber ? 'number-pad' : 'default')}
          secureTextEntry={password && !showPassword}
        />
        {password && (
          <Pressable onPress={() => setShowPassword(!showPassword)} style={{ padding: 4 }}>
             <StyledText text={showPassword ? 'Hide' : 'Show'} size={12} colors={theme.colors.gray} />
          </Pressable>
        )}
        {right && right}
      </View>
      {(error || errorMessage) && (
        <StyledText
          align="left"
          size={10}
          lineHeight={13}
          colors={theme.colors.red}
          text={errorMessage || ('Enter a valid ' + text)}
        />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', gap: 12 },
  inputcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.lightwhite,
    width: '100%',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    height: 52,
    color: theme.colors.black,
    fontSize: 14,
    fontFamily: 'Montserrat_400Regular',
  },
  number: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  image: {
    width: 24,
    height: 24,
    borderRadius: 30,
    borderWidth: 0.5,
    borderColor: theme.colors.lightwhite,
  },
});
