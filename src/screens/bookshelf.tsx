import { StyleSheet, TextInput, View } from 'react-native';
import { BookshelfList } from '../features/bookshelf-list';
import { useNavigation, useTheme } from '@react-navigation/native';
import { BookshelfStackParamList } from '../navigation/navigation.types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppColors } from '../common/themes';
import { IconButton } from '@common/components/icon-button';
import { useAppSelector } from '../core/store/hooks';
import { getBooks } from '../core/store/selectors';
import { ShelfBook } from '@classes/ShelfBook';

type BookshelfNavigationProp = NativeStackNavigationProp<
  BookshelfStackParamList,
  'Index'
>;

// separate component into a feature and leave this as only the screen containing the feature component
export function BookshelfScreen() {
  const navigation = useNavigation<BookshelfNavigationProp>();
  const books = useAppSelector(getBooks);

  const shelfBooks: ShelfBook[] = books.map((book, index) => {
    const { id, title, author, genre, status, cover } = book;
    // add id entry to redux
    // if (!id) {
    //   throw new Error(`The book ${title} does not have an ID`);
    // }
    return new ShelfBook(id || index, title, author, genre, status, cover);
  });
  const { colors } = useTheme();
  const themedStyles = styles(colors);

  return (
    <View style={themedStyles.container}>
      <View style={themedStyles.searchContainer}>
        <TextInput style={themedStyles.input} />
        <IconButton icon="funnel" />
      </View>
      <View style={themedStyles.border} />
      <BookshelfList books={shelfBooks} />
      <View style={{ position: 'absolute', right: 24, bottom: 24 }}>
        <IconButton icon="plus" onPress={() => navigation.navigate('Add')} />
      </View>
    </View>
  );
}

const styles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    searchContainer: {
      width: '100%',
      paddingTop: 10,
      paddingHorizontal: 12,
      flexDirection: 'row',
      gap: 10,
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    input: {
      height: 50,
      width: '85%',
      marginBottom: 12,
      borderRadius: 8,
      backgroundColor: colors.input,
      fontSize: 24,
    },
    buttonsContainer: {
      paddingBottom: 10,
      paddingHorizontal: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    border: {
      height: 4,
      width: '100%',
      backgroundColor: colors.secondary,
    },
  });
