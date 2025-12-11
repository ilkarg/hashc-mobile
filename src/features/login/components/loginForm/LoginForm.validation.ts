import type { ValidationObject } from "../../../../entities/global/model";
import type { LoginFormStore } from "../../../../entities/login/model";

const loginFormValidation = (loginFormStore: LoginFormStore) => {
  const username = (username: string) => {
    const usernameError: ValidationObject = { status: false, message: "" };
    
    if (!username) {
      usernameError.status = true;
      usernameError.message = "Enter username";
    } else if (username.length < 6) {
      usernameError.status = true;
      usernameError.message = "The length of the username must be at least 6";
    } else {
      usernameError.status = false;
      usernameError.message = "";
    }

    loginFormStore.setUsernameError(usernameError);
  }

  const password = (password: string) => {
    const passwordError: ValidationObject = { status: false, message: "" };

    if (!password) {
      passwordError.status = true;
      passwordError.message = "Enter password"
    } else if (password.length < 8 || password.length > 31) {
      passwordError.status = true;
      passwordError.message = "Password length must be greater than 8 and less than 31";
    } else {
      passwordError.status = false;
      passwordError.message = "";
    }

    loginFormStore.setPasswordError(passwordError);
  }

  return { username, password };
}

export default loginFormValidation;