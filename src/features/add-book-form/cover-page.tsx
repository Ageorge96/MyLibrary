import { View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { styles } from './styles';
import { Controller } from 'react-hook-form';
import { TextInput } from '@common/components/text-input';
import { Cover } from '@common/components/cover';
import { FormPageProps } from './types';

export function CoverFormPage({ control }: FormPageProps) {
  const { colors } = useTheme();
  const themedStyles = styles(colors);

  return (
    <View style={themedStyles.container}>
      <Controller
        control={control}
        name="cover"
        render={({ field: { onChange, value } }) => (
          <>
            <View style={themedStyles.coverView}>
              <Cover src={value} />
            </View>
            <TextInput label="Cover" onChangeText={onChange} />
          </>
        )}
      />
    </View>
  );
}
