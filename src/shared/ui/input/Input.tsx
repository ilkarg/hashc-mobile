import { useState } from "react";
import { 
  View, 
  Text, 
  TextInput,
  TouchableOpacity
} from "react-native";

import type { InputProps } from "../../../entities/shared/ui";

import inputStyles from "./Input.style";
import EyeIcon from "../../../assets/images/eye.svg";
import EyeOffIcon from "../../../assets/images/eyeOff.svg";

const Input: React.FC<InputProps> = (props) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return (
    <View style={props.style}>
      <Text style={inputStyles.label}>
        {props.label}
      </Text>
      <View style={inputStyles.inputContainer}>
        <TextInput
          secureTextEntry={props.type === "password" && !props.showPassword}
          onFocus={() => {
            setIsFocused(true);
          }}
          onBlur={() => setIsFocused(false)}
          style={[
            inputStyles.input,
            isFocused && (!props.value || props.value?.length === 0 ? inputStyles.focusedEmpty : inputStyles.focusedFilled)
          ]}
          placeholder={props.placeholder}
          placeholderTextColor="#95CA51"
          onChangeText={props.onChangeText}
          value={props.value}
        />
        {props.type === "password" &&
          <TouchableOpacity 
            onPress={props.showPasswordOnClick}
            activeOpacity={1}
            style={inputStyles.showPasswordIconContainer}
          >
            {props.showPassword ? 
              <EyeOffIcon style={{ backgroundColor: "transparent" }} /> :
              <EyeIcon style={{ backgroundColor: "transparent" }} />
            }
          </TouchableOpacity>
        }
      </View>
      {props.error && props.errorMessage && (
        <Text style={inputStyles.errorText}>
          {props.errorMessage}
        </Text>
      )}
    </View>
  );
}

export default Input;