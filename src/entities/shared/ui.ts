import { StyleProp, ViewStyle } from "react-native";

export interface CustomButtonProps {
  title: string;
  onPress?: () => void;
  short?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (inputText: string) => void;
  type?: "text" | "password";
  showPassword?: boolean;
  showPasswordOnClick?: () => void;
  error?: boolean;
  errorMessage?: string;
  style?: StyleProp<ViewStyle>;
}

export interface HeaderProps {
  header?: string;
  subheader?: string;
  style?: StyleProp<ViewStyle>;
}

export interface TextButtonProps {
  title: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export interface CustomCheckboxProps {
  title: string;
  isChecked: boolean;
  setIsChecked: (checked: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface NotificationProps {
  message: string;
  type?: NotificationType;
  duration?: number;
  onClose: () => void;
}