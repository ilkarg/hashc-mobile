import { View, Image } from "react-native";

import type { LoginFormStore } from "../../entities/login/model";

import LoginForm from "../../features/login/components/loginForm/LoginForm";
import loginScreenStyles from "./LoginScreen.style";
import Bg2Icon from "../../assets/images/bg2.svg";
import Notification from "../../shared/ui/notification/Notification";
import useLoginFormStore from "../../features/login/hooks/useLoginFormStore";

const LoginScreen: React.FC = (/*{ navigation }*/) => {
  const loginFormStore: LoginFormStore = useLoginFormStore();
  
  return (
    <View style={loginScreenStyles.view}>
      {loginFormStore.notification &&
        <Notification
          message={loginFormStore.notification.message}
          type={loginFormStore.notification.type}
          onClose={() => {
            loginFormStore.setNotification(null);
          }}
        />
      }
      <View style={loginScreenStyles.imageContainer}>
        <Bg2Icon 
          width={240}
          height={240}
        />
        <Image
          source={require("../../assets/images/bg3.png")}
          style={loginScreenStyles.image}
        />
      </View>
      <LoginForm />
    </View>
  );
}

export default LoginScreen;