import { GENRE, STATUS } from '@common/constants/enums';
import { Book } from './Book';

export class ShelfBook extends Book {
  status: STATUS;
  bookmark: number;

  constructor(
    id: number,
    title: string,
    author: string,
    genre: GENRE[],
    status: STATUS,
    cover?: string,
    // isbn?: number,
  ) {
    super(id, title, author, genre, 'bookshelf', cover);
    this.status = status;
    this.bookmark = 0;
  }

  get itemDetails() {
    const baseDetails = super.itemDetails;
    return {
      ...baseDetails,
      status: this.status,
      bookmark: this.bookmark,
    };
  }

  editBookmark(page: number) {
    if (page < 0) {
      throw new Error('Bookmark should be a positive number');
    }
    this.bookmark = page;
  }
}
