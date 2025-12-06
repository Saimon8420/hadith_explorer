import { useState } from 'react';
import { Books } from './components/Books';
import { Chapters } from './components/Chapters';
import { Hadiths } from './components/Hadiths';
import { ChapterHadiths } from './components/ChapterHadiths';
import { ThemeToggle } from './components/theme-toggle';
import { Button } from './components/ui/button';
import { BookOpen, Search, Home } from 'lucide-react';

type View = 'home' | 'books' | 'chapters' | 'chapter-hadiths' | 'search';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedBook, setSelectedBook] = useState<string>('');
  const [selectedChapter, setSelectedChapter] = useState<string>('');

  const handleBookSelect = (bookSlug: string) => {
    setSelectedBook(bookSlug);
    setCurrentView('chapters');
  };

  const handleChapterSelect = (chapterId: string) => {
    setSelectedChapter(chapterId);
    setCurrentView('chapter-hadiths');
  };

  const handleBackToChapters = () => {
    setCurrentView('chapters');
    setSelectedChapter('');
  };

  const handleBackToBooks = () => {
    setCurrentView('books');
    setSelectedBook('');
    setSelectedChapter('');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedBook('');
    setSelectedChapter('');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-6">
              <button
                onClick={handleBackToHome}
                className="flex items-center gap-2 font-bold text-lg md:text-xl hover:text-primary transition-colors"
              >
                <BookOpen className="h-6 w-6 text-primary" />
                <span className="hidden sm:inline">Hadith Explorer</span>
              </button>

              <nav className="hidden md:flex gap-2">
                <Button
                  variant={currentView === 'home' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={handleBackToHome}
                >
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
                <Button
                  variant={currentView === 'books' || currentView === 'chapters' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView('books')}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Books
                </Button>
                <Button
                  variant={currentView === 'search' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setCurrentView('search')}
                >
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </nav>
            </div>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {currentView === 'home' && (
          <div className="max-w-4xl mx-auto space-y-8 py-12">
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">
                Hadith Explorer
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Explore authentic Islamic Hadiths from the most trusted collections in Arabic, English, and Urdu
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div
                onClick={() => setCurrentView('books')}
                className="group cursor-pointer p-8 rounded-xl border-2 border-border hover:border-primary transition-all hover:shadow-lg bg-card"
              >
                <BookOpen className="h-12 w-12 text-primary mb-4" />
                <h2 className="text-2xl font-bold mb-2">Browse Collections</h2>
                <p className="text-muted-foreground">
                  Explore Hadiths organized by books and chapters from renowned Islamic scholars
                </p>
              </div>

              <div
                onClick={() => setCurrentView('search')}
                className="group cursor-pointer p-8 rounded-xl border-2 border-border hover:border-primary transition-all hover:shadow-lg bg-card"
              >
                <Search className="h-12 w-12 text-primary mb-4" />
                <h2 className="text-2xl font-bold mb-2">Search Hadiths</h2>
                <p className="text-muted-foreground">
                  Search through thousands of Hadiths with advanced filters and multilingual support
                </p>
              </div>
            </div>

            <div className="text-center pt-8 text-sm text-muted-foreground">
              <p>Data provided by <a href="https://hadithapi.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Hadith API</a></p>
            </div>
          </div>
        )}

        {currentView === 'books' && (
          <Books onBookSelect={handleBookSelect} />
        )}

        {currentView === 'chapters' && selectedBook && (
          <Chapters
            bookSlug={selectedBook}
            onBack={handleBackToBooks}
            onChapterSelect={handleChapterSelect}
          />
        )}

        {currentView === 'chapter-hadiths' && selectedBook && selectedChapter && (
          <ChapterHadiths
            bookSlug={selectedBook}
            chapterId={selectedChapter}
            onBack={handleBackToChapters}
          />
        )}

        {currentView === 'search' && <Hadiths />}
      </main>

      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-muted-foreground space-y-2">
            <p>Built with React, Tailwind CSS, shadcn/ui, and RTK Query</p>
            <p>
              Powered by{' '}
              <a
                href="https://hadithapi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                Hadith API
              </a>
            </p>
          </div>
        </div>
      </footer>

      <div className="md:hidden fixed bottom-4 right-4 left-4 bg-card border rounded-lg shadow-lg p-2 flex justify-around">
        <Button
          variant={currentView === 'home' ? 'default' : 'ghost'}
          size="sm"
          onClick={handleBackToHome}
          className="flex-1"
        >
          <Home className="h-4 w-4" />
        </Button>
        <Button
          variant={currentView === 'books' || currentView === 'chapters' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setCurrentView('books')}
          className="flex-1"
        >
          <BookOpen className="h-4 w-4" />
        </Button>
        <Button
          variant={currentView === 'search' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setCurrentView('search')}
          className="flex-1"
        >
          <Search className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default App;
