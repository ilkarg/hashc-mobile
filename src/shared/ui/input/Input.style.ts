import { StyleSheet } from "react-native";

const inputStyles = StyleSheet.create({
  label: {
    marginBottom: 5,
    color: "#FAFAFA",
    fontSize: 16
  },
  inputContainer: {
    position: "relative"
  },
  input: {
    fontFamily: "sans-serif",
    // fontFamily: "Inter-Regular",
    backgroundColor: "#232323",
    width: 344,
    height: 48,
    borderRadius: 90,
    fontSize: 16,
    paddingLeft: 20,
    color: "#B2F35F",
    borderWidth: 1,
    borderColor: "#444",
  },
  focusedEmpty: {
    borderColor: "#95CA51"
  },
  focusedFilled: {
    borderColor: "#B2F35F"
  },
  showPasswordIconContainer: {
    position: "absolute",
    right: 15,
    height: "100%",
    justifyContent: "center",
    alignItems: "center"
  },
  errorText: {
    color: '#D52B28',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});

export default inputStyles;