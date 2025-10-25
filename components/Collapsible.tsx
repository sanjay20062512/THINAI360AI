import { PropsWithChildren, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';

type CollapsibleProps = PropsWithChildren & {
  title: string;
  subtitle?: string;
};

export function Collapsible({ children, title, subtitle }: CollapsibleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useColorScheme() ?? 'light';
  const height = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    height: height.value,
    opacity: height.value > 0 ? 1 : 0,
  }));

  const toggleCollapse = () => {
    setIsOpen(!isOpen);
    height.value = withTiming(isOpen ? 0 : 2000, { duration: 300 }); // Use a large value
  };

  return (
    <View>
      <TouchableOpacity onPress={toggleCollapse} activeOpacity={0.8}>
        <View style={styles.heading}>
          <View style={styles.titleContainer}>
            <ThemedText type="defaultSemiBold" style={styles.title}>{title}</ThemedText>
            {subtitle && <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>}
          </View>
          <IconSymbol
            name="chevron.right"
            size={18}
            weight="medium"
            color={theme === 'light' ? '#374151' : '#d1d5db'}
            style={{ transform: [{ rotate: isOpen ? '90deg' : '0deg' }] }}
          />
        </View>
      </TouchableOpacity>
      <Animated.View style={[styles.contentWrapper, animatedStyle]}>
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleContainer: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 17,
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  contentWrapper: {
    overflow: 'hidden',
  },
  content: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
});
