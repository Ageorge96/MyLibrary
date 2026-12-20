import { Text, View } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';
import { GENRE, STATUS } from '@common/constants/enums';
import { useTheme } from '@react-navigation/native';
import { styles } from './styles';
import { TextInput } from '@components/text-input';
import { Controller } from 'react-hook-form';
import { DropDown } from '@components/drop-downs';
import { FormPageProps } from './types';
import { ErrorText } from '@common/components/error-text';

const genreOptions = Object.values(GENRE).map(value => {
  return { label: value, value: value };
});

const statusOptions = Object.values(STATUS).map(value => {
  return { label: value, value: value };
});

export function DetailsFormPage({ control, formErrors }: FormPageProps) {
  const { colors } = useTheme();
  const themedStyles = styles(colors);

  return (
    <View style={themedStyles.container}>
      <Controller
        control={control}
        name="title"
        rules={{ required: 'Please enter a title' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            label="Title"
            value={value}
            onChangeText={onChange}
            error={formErrors?.title}
          />
        )}
      />
      <Controller
        control={control}
        name="author"
        rules={{ required: 'Please enter an author' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            label="Author"
            value={value}
            onChangeText={onChange}
            error={formErrors?.author}
          />
        )}
      />

      <Controller
        control={control}
        name="genre"
        rules={{ required: 'Select at least one genre' }}
        render={({ field: { onChange, value } }) => (
          <View style={themedStyles.inputContainer}>
            <Text style={themedStyles.inputLabel}>Genre/s</Text>
            <MultiSelect
              data={genreOptions}
              placeholder="Select genre/s"
              placeholderStyle={themedStyles.dropDownText}
              value={value}
              onChange={onChange}
              labelField={'label'}
              valueField={'value'}
              maxSelect={4}
              style={themedStyles.input}
              containerStyle={themedStyles.dropDownContainer}
              itemTextStyle={themedStyles.dropDownText}
              selectedTextStyle={themedStyles.dropDownText}
              dropdownPosition="top"
              // inside
            />
            {formErrors?.genre?.message && (
              <ErrorText>{formErrors.genre.message}</ErrorText>
            )}
          </View>
        )}
      />

      <Controller
        control={control}
        name="status"
        render={({ field: { onChange, value } }) => (
          <DropDown
            label="Status"
            placeholder="Select Status"
            data={statusOptions}
            onChange={onChange}
            value={value}
          />
        )}
      />

      <Controller
        control={control}
        name="bookmark"
        rules={{
          validate: value => +value >= 0 || 'Input must be a positive number',
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            label="Bookmark"
            value={value}
            onChangeText={onChange}
            inputMode="numeric"
            keyboardType="numeric"
            error={formErrors?.bookmark}
          />
        )}
      />
    </View>
  );
}
