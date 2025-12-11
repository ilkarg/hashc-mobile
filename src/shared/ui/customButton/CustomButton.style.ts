import { StyleSheet } from "react-native";

const customButtonStyles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 90,
    width: 343,
    height: 48
  },
  label: {
    fontSize: 18
  },
  buttonShort: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 90,
    width: 164,
    height: 32
  },
  labelShort: {
    fontSize: 12
  },
  notDisabled: {
    backgroundColor: "#B2F35F"
  },
  labelNotDisabled: {
    color: "#121212"
  },
  disabled: {
    backgroundColor: "#7D7D7D"
  },
  labelDisabled: {
    color: "#FAFAFA"
  }
});

export default customButtonStyles;