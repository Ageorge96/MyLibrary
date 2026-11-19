import { GENRE, STATUS } from './constants/enums';

export interface BookShape {
  id?: number;
  title: string;
  author: string;
  genre: GENRE[];
  cover?: string;
  category: LibraryCategory;
}

export interface ShelfBookShape extends BookShape {
  status: STATUS;
  bookmark?: number;
}

export type LibraryCategory = 'bookshelf' | 'wishlist';
