import VideoGrid from '@/components/VideoGrid';
import { VIDEOS } from '@/data/videos';

export default function ExplorePage() {
  return (
    <div className="pb-8">
      <VideoGrid
        videos={VIDEOS}
        title="Explore Every Story"
        subtitle="Search, filter and sort the full EDUINS AI Studio library."
      />
    </div>
  );
}
