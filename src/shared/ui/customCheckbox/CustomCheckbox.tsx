import CheckBox from "@react-native-community/checkbox";
import { Pressable, Text } from "react-native";

import type { CustomCheckboxProps } from "../../../entities/shared/ui";

import customCheckboxStyles from "./CustomCheckbox.style";

const CustomCheckbox: React.FC<CustomCheckboxProps> = (props) => {
  return (
    <Pressable
      style={{ flexDirection: "row", alignItems: "center" }}
      onPress={() => props.setIsChecked(!props.isChecked)}
    >
      <CheckBox
        value={props.isChecked}
        onValueChange={props.setIsChecked}
        tintColors={{ true: "#B2F35F", false: "#B2F35F" }}
        boxType="square"
      />
      <Text style={customCheckboxStyles.text}>
        {props.title}
      </Text>
    </Pressable>
  );
}

export default CustomCheckbox;