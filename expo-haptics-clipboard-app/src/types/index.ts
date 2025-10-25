export type HapticFeedbackType = 'selection' | 'impact' | 'notification';

export interface ClipboardContent {
  text: string;
  copied: boolean;
}

export interface HapticButtonProps {
  feedbackType: HapticFeedbackType;
  onPress: () => void;
  title: string;
}

export interface ClipboardDemoProps {
  initialText?: string;
}