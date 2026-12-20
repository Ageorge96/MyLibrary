import { useTheme } from '@react-navigation/native';
import {
  Text,
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
  View,
} from 'react-native';
import { styles } from './styles';
import { FieldError } from 'react-hook-form';
import { ErrorText } from '../error-text';

export interface TextInputProps extends RNTextInputProps {
  label: string;
  error?: FieldError;
}

export function TextInput(props: TextInputProps) {
  const { label, error } = props;
  const { colors } = useTheme();
  const themedStyles = styles(colors);

  return (
    <View style={themedStyles.inputContainer}>
      <Text style={themedStyles.inputLabel}>{label}</Text>
      <RNTextInput style={themedStyles.input} {...props} />
      {error && <ErrorText>{error.message}</ErrorText>}
    </View>
  );
}
