import { ComponentType, useState } from 'react';
import { DetailsFormPage } from './details-page';
import { View } from 'react-native';
import { CoverFormPage } from './cover-page';
import { useNavigation, useTheme } from '@react-navigation/native';
import { styles } from './styles';
import { Button } from '@components/button';
import { useForm } from 'react-hook-form';
import {
  AddBookData,
  AddBookPages,
  BookshelfNavigationProp,
  FormPageProps,
} from './types';
import { useAppDispatch } from '../../core/store/hooks';
import { addBook } from '../../core/store/library-slice';
import { ShelfBookShape } from '@common/types';

const addBookScreens: Record<AddBookPages, ComponentType<FormPageProps>> = {
  details: DetailsFormPage,
  cover: CoverFormPage,
};

export function AddBookForm() {
  const { colors } = useTheme();
  const themedStyles = styles(colors);
  const navigation = useNavigation<BookshelfNavigationProp>();
  const [page, setPage] = useState<AddBookPages>('details');
  const dispatch = useAppDispatch();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AddBookData>({
    defaultValues: {
      title: '',
      author: '',
      genre: [],
      status: undefined,
      bookmark: 0,
      cover: '',
    },
  });

  const onContinue = () => setPage('cover');

  const onSubmit = ({
    title,
    author,
    genre,
    status,
    bookmark = 0,
    cover,
  }: AddBookData) => {
    const newBook: ShelfBookShape = {
      title,
      author,
      genre,
      status,
      bookmark,
      cover,
      category: 'bookshelf',
    };
    console.log(newBook);
    dispatch(addBook(newBook));
    navigation.goBack();
  };

  const FormPagination = addBookScreens[page];

  return (
    <>
      <FormPagination control={control} formErrors={errors} />

      <View style={themedStyles.navigationContainer}>
        {page === 'details' ? (
          <View style={themedStyles.navButtonView}>
            <Button
              title="Continue"
              onPress={() => handleSubmit(onContinue)()}
            />
          </View>
        ) : (
          <>
            <View style={themedStyles.navButtonView}>
              <Button title="Back" onPress={() => setPage('details')} />
            </View>
            <View style={themedStyles.navButtonView}>
              <Button
                title="Continue"
                onPress={() => handleSubmit(onSubmit)()}
              />
            </View>
          </>
        )}
      </View>
    </>
  );
}
