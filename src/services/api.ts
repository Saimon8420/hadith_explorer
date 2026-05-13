import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_KEY = '$2y$10$ATRKfasnvKCBzsv6CKdq9CVn6leBO8nhOQ2kDHJ3jZC3VXKEfS';
const BASE_URL = 'https://hadithapi.com/api';

export interface Book {
  bookSlug: string;
  bookName: string;
  writerName: string;
  hadiths_count: string;
  chapters_count: string;
  id: string;
}

export interface Chapter {
  id: string;
  chapterId: string;
  bookSlug: string;
  chapterNumber: string;
  chapterEnglish: string;
  chapterUrdu: string;
  chapterArabic: string;
}

export interface Hadith {
  id: string;
  hadithNumber: string;
  englishNarrator: string;
  hadithEnglish: string;
  hadithUrdu: string;
  urduNarrator: string;
  hadithArabic: string;
  arabicNarrator: string;
  bookSlug: string;
  chapterId: string;
  status: string;
}

export interface BooksResponse {
  status: number;
  message: string;
  books: Book[];
}

export interface ChaptersResponse {
  status: number;
  message: string;
  chapters: {
    data: Chapter[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface HadithsResponse {
  status: number;
  message: string;
  hadiths: {
    data: Hadith[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export const hadithApi = createApi({
  reducerPath: 'hadithApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (builder) => ({
    getBooks: builder.query<BooksResponse, void>({
      query: () => `books?apiKey=${API_KEY}`,
    }),
    getChapters: builder.query<ChaptersResponse, { bookSlug: string; paginate?: number; page?: number }>({
      query: ({ bookSlug, paginate = 25, page = 1 }) =>
        `${bookSlug}/chapters?apiKey=${API_KEY}&paginate=${paginate}&page=${page}`,
    }),
    getHadiths: builder.query<HadithsResponse, {
      hadithEnglish?: string;
      hadithUrdu?: string;
      hadithArabic?: string;
      hadithNumber?: string;
      book?: string;
      chapter?: string;
      status?: string;
      paginate?: number;
      page?: number;
    }>({
      query: (params) => {
        const queryParams = new URLSearchParams({ apiKey: API_KEY });

        if (params.hadithEnglish) queryParams.append('hadithEnglish', params.hadithEnglish);
        if (params.hadithUrdu) queryParams.append('hadithUrdu', params.hadithUrdu);
        if (params.hadithArabic) queryParams.append('hadithArabic', params.hadithArabic);
        if (params.hadithNumber) queryParams.append('hadithNumber', params.hadithNumber);
        if (params.book) queryParams.append('book', params.book);
        if (params.chapter) queryParams.append('chapter', params.chapter);
        if (params.status) queryParams.append('status', params.status);
        if (params.paginate) queryParams.append('paginate', params.paginate.toString());
        if (params.page) queryParams.append('page', params.page.toString());

        return `hadiths?${queryParams.toString()}`;
      },
    }),
  }),
});

export const {
  useGetBooksQuery,
  useGetChaptersQuery,
  useGetHadithsQuery
} = hadithApi;
