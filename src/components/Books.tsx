import { useGetBooksQuery } from '../services/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Loader } from './ui/spinner';
import { BookOpen, User, FileText, BookMarked } from 'lucide-react';

interface BooksProps {
  onBookSelect?: (bookSlug: string) => void;
}

export function Books({ onBookSelect }: BooksProps) {
  const { data, isLoading, error } = useGetBooksQuery();

  if (isLoading) {
    return <Loader message="Loading books..." />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg text-destructive">Error loading books. Please try again later.</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold">Hadith Collections</h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Explore authentic Hadith collections from renowned Islamic scholars
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {data?.books?.map((book) => (
          <Card
            key={book.id}
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => onBookSelect?.(book.bookSlug)}
          >
            <CardHeader>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg md:text-xl">{book.bookName}</CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    <User className="h-3 w-3" />
                    <span className="text-xs md:text-sm">{book.writerName}</span>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  <span>{book.hadiths_count} Hadiths</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <BookMarked className="h-4 w-4" />
                  <span>{book.chapters_count} Chapters</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
