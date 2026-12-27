import VideoGrid from '@/components/VideoGrid';
import { VIDEOS } from '@/data/videos';
import { useSearchParams } from 'react-router-dom';

export default function CategoriesPage() {
  const [params] = useSearchParams();
  const genre = params.get('genre') ?? '';
  return (
    <div className="pb-8">
      <VideoGrid
        videos={VIDEOS}
        title="Browse by Category"
        subtitle="Pick a genre and dive into its worlds."
        initialGenre={genre}
      />
    </div>
  );
}
