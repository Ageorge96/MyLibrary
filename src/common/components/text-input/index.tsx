import { useTheme } from '@react-navigation/native';
import {
  Text,
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
  View,
} from 'react-native';
import { styles } from './styles';

export interface TextInputProps extends RNTextInputProps {
  label: string;
}

export function TextInput(props: TextInputProps) {
  const { label } = props;
  const { colors } = useTheme();
  const themedStyles = styles(colors);

  return (
    <View style={themedStyles.inputContainer}>
      <Text style={themedStyles.inputLabel}>{label}</Text>
      <RNTextInput style={themedStyles.input} {...props} />
    </View>
  );
}
