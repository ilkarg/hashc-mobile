import { create } from "zustand";

import type { LoginFormStore } from "../../../entities/login/model";
import type { ValidationObject } from "../../../entities/global/model";
import type { NotificationState } from "../../../entities/global/ui";

const useLoginFormStore = create<LoginFormStore>((set) => ({
  data: {
    username: "",
    password: "",
    totp_code: "",
    email_code: ""
  },
  showPassword: false,
  // isChecked: false,
  errors: {
    username: { status: false, message: "" },
    password: { status: false, message: "" }
  },
  notification: null,
  apiError: false,

  setUsername: (newUsername: string) =>
    set((state: LoginFormStore) => ({
      ...state,
      data: {
        ...state.data,
        username: newUsername
      }
    })),
  setPassword: (newPassword: string) =>
    set((state: LoginFormStore) => ({
      ...state,
      data: {
        ...state.data,
        password: newPassword
      }
    })),
  setTotpCode: (newTotpCode: string) =>
    set((state: LoginFormStore) => ({
      ...state,
      data: {
        ...state.data,
        totp_code: newTotpCode
      }
    })),
  setEmailCode: (newEmailCode: string) =>
    set((state: LoginFormStore) => ({
      ...state,
      data: {
        ...state.data,
        email_code: newEmailCode
      }
    })),
  setShowPassword: (newShowPassword: boolean) =>
    set((state: LoginFormStore) => ({
      ...state,
      showPassword: newShowPassword
    })),
  // setIsChecked: (newIsChecked: boolean) =>
  //   set((state: LoginFormStore) => ({
  //     ...state,
  //     isChecked: newIsChecked
  //   })),
  setUsernameError: (newUsernameError: ValidationObject) =>
    set((state: LoginFormStore) => ({
      ...state,
      errors: {
        ...state.errors,
        username: newUsernameError
      }
    })),
  setPasswordError: (newPasswordError: ValidationObject) =>
    set((state: LoginFormStore) => ({
      ...state,
      errors: {
        ...state.errors,
        password: newPasswordError
      }
    })),
  setNotification: (newNotification: NotificationState | null) =>
    set((state: LoginFormStore) => ({
      ...state,
      notification: newNotification
    })),
  setApiError: (newApiError: boolean) =>
    set((state: LoginFormStore) => ({
      ...state,
      apiError: newApiError
    })),
  restore: () =>
    set((state: LoginFormStore) => ({
      ...state,
      username: "",
      password: "",
      totp_code: "",
      email_code: "",
      showPassword: false,
      // isChecked: false,
      errors: {
        username: { status: false, message: "" },
        password: { status: false, message: "" }
      },
      notification: null,
      apiError: false
    }))
}));

export default useLoginFormStore;