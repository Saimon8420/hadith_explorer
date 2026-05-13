import { useGetChaptersQuery } from '../services/api';
import { Card, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Loader, Spinner } from './ui/spinner';
import { ArrowLeft, BookMarked } from 'lucide-react';
import { useState } from 'react';

interface ChaptersProps {
  bookSlug: string;
  onBack?: () => void;
  onChapterSelect?: (chapterId: string) => void;
}

export function Chapters({ bookSlug, onBack, onChapterSelect }: ChaptersProps) {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, error } = useGetChaptersQuery({
    bookSlug,
    paginate: 25,
    page,
  });
  const isRefetching = isFetching && !isLoading;

  if (isLoading) {
    return <Loader message="Loading chapters..." />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg text-destructive">Error loading chapters. Please try again later.</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold capitalize">
            {bookSlug.replace(/-/g, ' ')} - Chapters
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Total: {data?.chapters?.total || 0} chapters
          </p>
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 transition-opacity ${isRefetching ? 'opacity-50 pointer-events-none' : ''}`}>
        {data?.chapters?.data?.map((chapter) => (
          <Card
            key={chapter.id}
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => onChapterSelect?.(chapter.chapterNumber)}
          >
            <CardHeader>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                  <BookMarked className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium text-muted-foreground">
                      Chapter {chapter.chapterNumber}
                    </span>
                  </div>
                  <CardTitle className="text-base md:text-lg mb-2">
                    {chapter.chapterEnglish}
                  </CardTitle>
                  {chapter.chapterArabic && (
                    <p className="text-right text-lg md:text-xl font-arabic text-muted-foreground mt-2 leading-relaxed">
                      {chapter.chapterArabic}
                    </p>
                  )}
                  {chapter.chapterUrdu && (
                    <p className="text-right text-sm md:text-base text-muted-foreground mt-1">
                      {chapter.chapterUrdu}
                    </p>
                  )}
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {data?.chapters && data.chapters.last_page > 1 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </Button>
          <div className="flex items-center gap-2 px-4">
            {isRefetching && <Spinner size="sm" />}
            <span>Page {page} of {data.chapters.last_page}</span>
          </div>
          <Button
            variant="outline"
            onClick={() => setPage(p => Math.min(data.chapters.last_page, p + 1))}
            disabled={page === data.chapters.last_page}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
