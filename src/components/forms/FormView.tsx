import { MotiView } from "moti";
import React from "react";
import { View, StyleSheet, ScrollViewProps } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { KeyboardAwareScrollView, KeyboardToolbar } from "react-native-keyboard-controller";

interface FormViewProps {
  children: React.ReactNode;
  spacing?: number;
  lastItemSpacing?: number;
  containerStyle?: any;
  contentContainerStyle?: any;
  scrollViewProps?: ScrollViewProps;
  toolbar?: boolean;
}

export const FormView = React.memo(
  ({
    children,
    spacing = 24,
    lastItemSpacing = 32,
    containerStyle,
    contentContainerStyle,
    scrollViewProps,
    toolbar = false,
  }: FormViewProps) => {
    const childrenArray = React.Children.toArray(children).filter(Boolean);

    const renderFormItems = () => (
      <>
        {childrenArray.map((child, index) => {
          const isLastItem = index === childrenArray.length - 1;
          const space = isLastItem ? lastItemSpacing : spacing;

          return (
            <MotiView
              key={index}
              from={{ opacity: 0, translateY: 10 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{
                type: "timing",
                duration: 500,
                delay: index * 100,
              }}
              style={{ marginBottom: space }}
            >
              {child}
            </MotiView>
          );
        })}
      </>
    );

    return (
      <>
        <KeyboardAwareScrollView
          style={[{ flex: 1 }, containerStyle]}
          contentContainerStyle={[{ paddingBottom: 16, flexGrow: 1 }, contentContainerStyle]}
          ScrollViewComponent={ScrollView}
          bounces
          bottomOffset={50}
          showsVerticalScrollIndicator={false}
          {...scrollViewProps}
        >
          <View style={{ flex: 1 }}>{renderFormItems()}</View>
        </KeyboardAwareScrollView>

        {toolbar && <KeyboardToolbar />}
      </>
    );
  }
);

FormView.displayName = "FormView";
