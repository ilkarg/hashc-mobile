import { StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';


const loginFormStyles = StyleSheet.create({
  mobileView: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#1f1f1f",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 32,
  },
  tabletView: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#1f1f1f",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: hp("9%"),
    height: hp("65%")
  },
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    elevation: 15,
  },
  optionsRow: {
    flexDirection: "row",
    // justifyContent: "space-between",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },
  mobileNoAccount: {
    flexDirection: "row",
    paddingTop: 20
  },
  tabletNoAccount: {
    flexDirection: "row",
    paddingTop: 20,
    paddingBottom: hp("7%")
  },
  noAccountLabel: {
    color: "#FAFAFA",
    fontSize: 12,
    paddingRight: 5
  }
});

export default loginFormStyles;