import { GENRE } from '@common/constants/enums';
import { LibraryCategory } from '@common/types';

export abstract class Book {
  private id: number;
  // private isbn?: number;
  title: string;
  author: string;
  genre: GENRE[];
  cover?: string;
  readonly category: LibraryCategory;

  constructor(
    id: number,
    title: string,
    author: string,
    genre: GENRE[],
    category: LibraryCategory,
    cover?: string,
    // isbn?: number,
  ) {
    this.id = id;
    // this.isbn = isbn;
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.category = category;
    this.cover = cover;
  }

  get itemDetails() {
    return {
      id: this.id,
      // isbn: this.isbn,
      title: this.title,
      author: this.author,
      genre: this.genre,
      cover: this.cover,
    };
  }
}
