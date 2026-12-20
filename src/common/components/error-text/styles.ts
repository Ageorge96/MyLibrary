import { AppColors } from '@common/themes';
import { StyleSheet } from 'react-native';

export const styles = (colors: AppColors) =>
  StyleSheet.create({
    error: {
      color: colors.error,
      fontSize: 14,
    },
  });
