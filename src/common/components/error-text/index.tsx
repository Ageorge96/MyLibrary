import { useTheme } from '@react-navigation/native';
import { ReactNode } from 'react';
import { Text } from 'react-native';
import { styles } from './styles';

interface ErrorTextProps {
  children: ReactNode;
}

export function ErrorText({ children }: ErrorTextProps) {
  const { colors } = useTheme();
  const themedStyles = styles(colors);
  return <Text style={themedStyles.error}>{children}</Text>;
}
