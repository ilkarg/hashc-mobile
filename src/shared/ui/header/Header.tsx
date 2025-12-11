import { View, Text } from "react-native";

import type { HeaderProps } from "../../../entities/shared/ui";

import headerStyles from "./Header.style";

const Header: React.FC<HeaderProps> = (props) => {
  return (
    <View style={[
      headerStyles.view,
      props.style
    ]}>
      {props.header &&
        <Text style={headerStyles.header}>
          {props.header}
        </Text>
      }
      {props.subheader && 
        <Text style={headerStyles.subheader}>
          {props.subheader}
        </Text>
      }
    </View>
  );
}

export default Header;