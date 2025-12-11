import { Pressable, Text } from "react-native";

import type { TextButtonProps } from "../../../entities/shared/ui";

import textButtonStyles from "./TextButton.style";

const TextButton: React.FC<TextButtonProps> = (props) => {
  return (
    <Pressable
      onPress={props.onPress}
      style={({ pressed }: any) => [
        props.style,
        pressed && textButtonStyles.pressed
      ]}
    >
      <Text 
        style={textButtonStyles.text}
      >
        {props.title}
      </Text>
    </Pressable>
  ); 
}

export default TextButton;