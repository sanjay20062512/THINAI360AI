import * as Haptics from 'expo-haptics';

export const triggerImpact = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
};

export const triggerNotification = async () => {
    await Haptics.notificationAsync({
        type: Haptics.NotificationFeedbackType.Success,
    });
};

export const triggerSelection = async () => {
    await Haptics.selectionAsync();
};