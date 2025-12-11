import { useRef, useEffect } from "react";
import { 
  Animated, 
  Dimensions, 
  View,
  Text 
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useMediaContext } from "rn-declarative";

import type { LoginFormStore } from "../../../../entities/login/model";

import CustomButton from "../../../../shared/ui/customButton/CustomButton";
import Input from "../../../../shared/ui/input/Input";
import Header from "../../../../shared/ui/header/Header";
import loginFormStyles from "./LoginForm.style";
import TextButton from "../../../../shared/ui/textButton/TextButton";
import useLoginFormStore from "../../hooks/useLoginFormStore";
import loginFormValidation from "./LoginForm.validation";
import { fetchLogin } from "../../services/login.service";
// import CustomCheckbox from "../../../../shared/ui/customCheckbox/CustomCheckbox";

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const LoginForm: React.FC = () => {
  const { isPhone } = useMediaContext();
  const loginFormStore: LoginFormStore = useLoginFormStore();
  const validation = loginFormValidation(loginFormStore);
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT + 400)).current;

  useEffect(() => {
    loginFormStore.restore();

    validation.username(loginFormStore.data.username);
    validation.password(loginFormStore.data.password);

    Animated.spring(translateY, {
      toValue: SCREEN_HEIGHT,
      useNativeDriver: true,
      tension: 0.01,
      friction: 15,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        loginFormStyles.container,
        isPhone ? loginFormStyles.mobileView : loginFormStyles.tabletView,
        {
          transform: [{ translateY: translateY }],
        }
      ]}
    >
      <Header 
        header="Welcome"
        subheader="Please sign in to your account below."
      />
      <KeyboardAwareScrollView
        enableAutomaticScroll={true}
        enableOnAndroid={true}
      >
        <Input 
          label="Username"
          placeholder="Username"
          error={loginFormStore.errors.username.status}
          errorMessage={loginFormStore.errors.username.message}
          onChangeText={(inputText: string) => {
            loginFormStore.setUsername(inputText);
            validation.username(inputText);

            if (loginFormStore.apiError) {
              loginFormStore.setApiError(false);
            }
          }}
          value={loginFormStore.data.username}
          style={{ marginTop: 46.5 }}
        />
        <Input
          label="Password"
          type="password"
          showPassword={loginFormStore.showPassword}
          showPasswordOnClick={() => loginFormStore.setShowPassword(!loginFormStore.showPassword)}
          placeholder="*******"
          error={loginFormStore.errors.password.status}
          errorMessage={loginFormStore.errors.password.message}
          onChangeText={(inputText: string) => {
            loginFormStore.setPassword(inputText);
            validation.password(inputText);

            if (loginFormStore.apiError) {
              loginFormStore.setApiError(false);
            }
          }}
          value={loginFormStore.data.password}
          style={{ marginTop: 12 }}
        />
      </KeyboardAwareScrollView>
      <View style={loginFormStyles.optionsRow}>
        {/* <CustomCheckbox
          title="Remember me"
          isChecked={loginFormStore.isChecked}
          setIsChecked={loginFormStore.setIsChecked}
        /> */}
        <TextButton
          title="Forgot password?"
          onPress={() => {}}
        />
      </View>
      <CustomButton 
        title="Log in"
        disabled={loginFormStore.apiError || loginFormStore.errors.username.status || loginFormStore.errors.password.status}
        onPress={() => {
          fetchLogin(loginFormStore.data)
            .then((res: any) => {
              if (res) {
                if (!res.success && res.code === "INVALID_CREDENTIALS") {
                  loginFormStore.setNotification({
                    message: "Неверные логин или пароль",
                    type: "error"
                  });
                  loginFormStore.setApiError(true);
                  return;
                } else if (res.success && res.data.username === loginFormStore.data.username) {
                  loginFormStore.setNotification({
                    message: "Вы успешно вошли в аккаунт!",
                    type: "success"
                  });
                }
              }
            });
        }}
        style={{ marginTop: 28 }}
      />
      <View style={isPhone ? loginFormStyles.mobileNoAccount : loginFormStyles.tabletNoAccount}>
        <Text style={loginFormStyles.noAccountLabel}>No account?</Text>
        <TextButton
          title="Sign up now"
          onPress={() => {}}
        />
      </View>
    </Animated.View>
  );
}

export default LoginForm;