import { useState } from 'react';
import { useGetHadithsQuery } from '../services/api';
import { Card, CardContent, CardHeader, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Loader, Spinner } from './ui/spinner';
import { ArrowLeft, BookOpen, CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';

interface ChapterHadithsProps {
  bookSlug: string;
  chapterId: string;
  onBack?: () => void;
}

export function ChapterHadiths({ bookSlug, chapterId, onBack }: ChapterHadithsProps) {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, error } = useGetHadithsQuery({
    book: bookSlug,
    chapter: chapterId,
    paginate: 10,
    page,
  });
  const isRefetching = isFetching && !isLoading;

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'sahih':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'hasan':
        return <HelpCircle className="h-4 w-4 text-yellow-500" />;
      case 'da\'eef':
      case 'daeef':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'sahih':
        return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-950';
      case 'hasan':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-950';
      case 'da\'eef':
      case 'daeef':
        return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-950';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  if (isLoading) {
    return <Loader message="Loading hadiths..." />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg text-destructive">Error loading hadiths. Please try again later.</div>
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
            {bookSlug.replace(/-/g, ' ')} - Chapter {chapterId}
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            {data?.hadiths?.total || 0} hadiths in this chapter
          </p>
        </div>
      </div>

      {data?.hadiths?.data && data.hadiths.data.length > 0 ? (
        <>
          <div className={`grid grid-cols-1 gap-4 transition-opacity ${isRefetching ? 'opacity-50 pointer-events-none' : ''}`}>
            {data.hadiths.data.map((hadith) => (
              <Card key={hadith.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(hadith.status)}`}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(hadith.status)}
                          {hadith.status}
                        </span>
                      </span>
                      <span className="text-sm text-muted-foreground">
                        #{hadith.hadithNumber}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {hadith.hadithArabic && (
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-right text-xl md:text-2xl leading-loose font-arabic">
                        {hadith.hadithArabic}
                      </p>
                      {hadith.arabicNarrator && (
                        <p className="text-right text-sm text-muted-foreground mt-2 font-arabic">
                          {hadith.arabicNarrator}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="space-y-2">
                    {hadith.englishNarrator && (
                      <CardDescription className="text-xs">
                        Narrated by: {hadith.englishNarrator}
                      </CardDescription>
                    )}
                    <p className="text-sm md:text-base leading-relaxed">
                      {hadith.hadithEnglish}
                    </p>
                  </div>

                  {hadith.hadithUrdu && (
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <p className="text-right text-sm md:text-base leading-relaxed">
                        {hadith.hadithUrdu}
                      </p>
                      {hadith.urduNarrator && (
                        <p className="text-right text-xs text-muted-foreground mt-2">
                          {hadith.urduNarrator}
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {data.hadiths.last_page > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="outline"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <div className="flex items-center gap-2 px-4 text-sm">
                {isRefetching && <Spinner size="sm" />}
                <span>Page {page} of {data.hadiths.last_page}</span>
              </div>
              <Button
                variant="outline"
                onClick={() => setPage(p => Math.min(data.hadiths.last_page, p + 1))}
                disabled={page === data.hadiths.last_page}
              >
                Next
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="flex items-center justify-center min-h-[200px]">
          <div className="text-center space-y-2">
            <p className="text-lg text-muted-foreground">No hadiths found in this chapter</p>
            <Button variant="outline" onClick={onBack}>
              Go Back
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
