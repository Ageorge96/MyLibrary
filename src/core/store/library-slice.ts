import { ShelfBookShape } from '@common/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LibraryState {
  books: ShelfBookShape[];
}

const initialState: LibraryState = {
  books: [],
};

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    addBook: ({ books }, { payload }: PayloadAction<ShelfBookShape>) => {
      books.push(payload);
    },
    removeBook: (
      { books },
      { payload }: PayloadAction<ShelfBookShape['id']>,
    ) => {
      books.filter(book => book.id !== payload);
    },
  },
});

export const { addBook } = librarySlice.actions;
export default librarySlice.reducer;
