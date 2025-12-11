import { useEffect, useState } from 'react';
import { Text, Animated, TouchableOpacity } from 'react-native';

import type { NotificationProps } from '../../../entities/shared/ui';

import notificationStyles from './Notification.style';

const Notification: React.FC<NotificationProps> = (props) => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(-100));
  const color = {
    success: "#4CAF50",
    error: "#F44336",
    warning: "#FF9800",
    info: "#2196F3"
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      handleClose();
    }, props.duration ?? 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      props.onClose?.();
    });
  };

  return (
    <Animated.View
      style={[
        notificationStyles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
          backgroundColor: color[props.type ?? "info"],
        },
      ]}
    >
      <Text style={notificationStyles.message}>{props.message}</Text>
      <TouchableOpacity onPress={handleClose} style={notificationStyles.closeButton}>
        <Text style={notificationStyles.closeText}>×</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default Notification;