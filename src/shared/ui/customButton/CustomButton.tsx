import { useRef } from "react";
import { TouchableOpacity, Text, Animated } from "react-native";

import type { CustomButtonProps } from "../../../entities/shared/ui";

import customButtonStyles from "./CustomButton.style";

const CustomButton: React.FC<CustomButtonProps> = (props) => {
  const backgroundColorAnim = useRef(new Animated.Value(0)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(backgroundColorAnim, {
        toValue: 1,
        duration: 125,
        useNativeDriver: true,
      }),
      Animated.timing(backgroundColorAnim, {
        toValue: 0,
        duration: 125,
        useNativeDriver: true,
      })
    ]).start();

    props.onPress?.();
  };

  const backgroundColor = backgroundColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#B2F35F", "#95CA51"]
  });

  return (
    <TouchableOpacity 
      style={props.style}
      activeOpacity={1}
      disabled={props.disabled}
      onPress={() => {
        handlePress();
      }}
    >
      <Animated.View
        style={[
          props.short ? customButtonStyles.buttonShort : customButtonStyles.button,
          props.disabled ? customButtonStyles.disabled : customButtonStyles.notDisabled,
          !props.disabled && {backgroundColor}
        ]}
      >
        <Text 
          style={[
            props.short ? customButtonStyles.labelShort : customButtonStyles.label,
            props.disabled ? customButtonStyles.labelDisabled : customButtonStyles.labelNotDisabled
          ]}
        >
          {props.title}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

export default CustomButton;