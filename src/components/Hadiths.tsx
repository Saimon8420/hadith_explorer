import { useEffect, useState } from 'react';
import { useGetHadithsQuery } from '../services/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select } from './ui/select';
import { Loader, Spinner } from './ui/spinner';
import { Search, BookOpen, CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';

export function Hadiths() {
  const [searchParams, setSearchParams] = useState({
    hadithEnglish: '',
    book: '',
    status: '',
    paginate: 25,
  });
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [searchParams.hadithEnglish, searchParams.book, searchParams.status]);

  const { data, isLoading, isFetching, error } = useGetHadithsQuery({
    ...searchParams,
    hadithEnglish: searchParams.hadithEnglish || undefined,
    book: searchParams.book || undefined,
    status: searchParams.status || undefined,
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

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold">Search Hadiths</h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Search through thousands of authentic Hadiths
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search Text</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search in English..."
                  value={searchParams.hadithEnglish}
                  onChange={(e) =>
                    setSearchParams({ ...searchParams, hadithEnglish: e.target.value })
                  }
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Book</label>
              <Select
                value={searchParams.book}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, book: e.target.value })
                }
              >
                <option value="">All Books</option>
                <option value="sahih-bukhari">Sahih Bukhari</option>
                <option value="sahih-muslim">Sahih Muslim</option>
                <option value="al-tirmidhi">Jami' Al-Tirmidhi</option>
                <option value="abu-dawood">Sunan Abu Dawood</option>
                <option value="ibn-e-majah">Sunan Ibn-e-Majah</option>
                <option value="sunan-nasai">Sunan An-Nasa'i</option>
                <option value="mishkat">Mishkat Al-Masabih</option>
                <option value="musnad-ahmad">Musnad Ahmad</option>
                <option value="al-silsila-sahiha">Al-Silsila Sahiha</option>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select
                value={searchParams.status}
                onChange={(e) =>
                  setSearchParams({ ...searchParams, status: e.target.value })
                }
              >
                <option value="">All Status</option>
                <option value="Sahih">Sahih</option>
                <option value="Hasan">Hasan</option>
                <option value="Da'eef">Da'eef</option>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading && <Loader message="Searching hadiths..." />}

      {error && (
        <div className="flex items-center justify-center min-h-[200px]">
          <div className="text-lg text-destructive">Error loading hadiths. Please try again later.</div>
        </div>
      )}

      {data?.hadiths?.data && (
        <>
          <div className="text-sm text-muted-foreground">
            Found {data.hadiths.total} hadiths
          </div>

          <div className={`grid grid-cols-1 gap-4 transition-opacity ${isRefetching ? 'opacity-50 pointer-events-none' : ''}`}>
            {data.hadiths.data.map((hadith) => (
              <Card key={hadith.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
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
                    <span className="text-xs text-muted-foreground capitalize">
                      {hadith.bookSlug?.replace(/-/g, ' ')}
                    </span>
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
      )}
    </div>
  );
}
