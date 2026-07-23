import { Text } from 'react-native';
import { ReactNode } from 'react';
import { theme } from '../constants/theme';
import { RFValue } from 'react-native-responsive-fontsize';

export default function StyledText({
  text,
  size,
  family,
  children,
  align,
  colors,
  position = 'right',
  lineHeight,
  nol,
  w,
  clicked,
  decoration = 'none',
}: {
  text: string;
  size: number;
  family?: string;
  children?: ReactNode;
  align?: 'center' | 'right' | 'left' | 'auto' | 'justify' | undefined;
  colors?: string;
  position?: 'right' | 'left';
  lineHeight?: number;
  nol?: number;
  w?: any;
  clicked?: () => void;
  decoration?: 'none' | 'line-through' | 'underline' | 'underline line-through';
}) {
  let mappedFamily = 'Montserrat_400Regular';
  
  // Premium typography scaling mapping
  if (family?.includes('Bold')) {
    mappedFamily = 'Montserrat_700Bold';
  } else if (family?.includes('Semibold') || family?.includes('SemiBold')) {
    mappedFamily = 'Montserrat_600SemiBold';
  } else if (family?.includes('Medium')) {
    mappedFamily = 'Montserrat_500Medium';
  } else if (family?.includes('Regular')) {
    mappedFamily = 'Montserrat_400Regular';
  } else if (family) {
    mappedFamily = family;
  }

  // Remove the artificial cap at 16 to allow premium large headings
  const finalSize = size;
  const finalLineHeight = lineHeight || finalSize * 1.5;

  return (
    <Text
      onPress={clicked}
      allowFontScaling={true}
      numberOfLines={nol ?? undefined}
      style={{
        color: colors || theme.colors.white,
        fontSize: RFValue(finalSize),
        fontFamily: mappedFamily,
        textAlign: align,
        lineHeight: finalLineHeight,
        width: w,
        textDecorationLine: decoration,
      }}>
      {position === 'left' && children}
      {text}
      {position === 'right' && children}
    </Text>
  );
}
