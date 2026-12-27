import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import ExplorePage from '@/pages/ExplorePage';
import OriginalsPage from '@/pages/OriginalsPage';
import CategoriesPage from '@/pages/CategoriesPage';
import WatchlistPage from '@/pages/WatchlistPage';
import VideoDetailsPage from '@/pages/VideoDetailsPage';
import { VIDEOS } from '@/data/videos';
import { useScrollToTop } from '@/hooks/useScrollToTop';

export default function App() {
  useScrollToTop();

  return (
    <div className="flex min-h-screen flex-col bg-main">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/originals" element={<OriginalsPage videos={VIDEOS.filter((v) => v.original)} />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/video/:videoId" element={<VideoDetailsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
