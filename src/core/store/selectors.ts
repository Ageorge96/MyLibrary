import { createSelector } from "@reduxjs/toolkit";
import { RootState } from ".";


export const getBooks = createSelector(
  [(state: RootState) => state.library],
  (library) => {return library.books}
);