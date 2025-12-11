import type { ValidationObject } from "../global/model";
import type { NotificationState } from "../global/ui";

export interface LoginData {
  username: string;
  password: string;
  totp_code: string;
  email_code: string;
}

export interface LoginFormStore {
  data: LoginData;
  showPassword: boolean;
  // isChecked: boolean;
  errors: {
    username: ValidationObject;
    password: ValidationObject;
  };
  notification: NotificationState | null;
  apiError: boolean;

  setUsername: (newUsername: string) => void;
  setPassword: (newPassword: string) => void;
  setTotpCode: (newTotpCode: string) => void;
  setEmailCode: (newEmailCode: string) => void;
  setShowPassword: (newShowPassword: boolean) => void;
  // setIsChecked: (newIsChecked: boolean) => void;
  setUsernameError: (newUsernameError: ValidationObject) => void;
  setPasswordError: (newPasswordError: ValidationObject) => void;
  setNotification: (newNotification: NotificationState | null) => void;
  setApiError: (newApiError: boolean) => void;
  restore: () => void;
}