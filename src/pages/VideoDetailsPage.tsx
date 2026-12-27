import { Navigate, useParams } from 'react-router-dom';
import VideoDetails from '@/components/VideoDetails';
import { VIDEOS } from '@/data/videos';

export default function VideoDetailsPage() {
  const { videoId } = useParams<{ videoId: string }>();
  const video = VIDEOS.find((v) => v.id === videoId);

  if (!video) return <Navigate to="/explore" replace />;

  const related = VIDEOS.filter(
    (v) => v.id !== video.id && (v.category === video.category || v.language === video.language)
  ).slice(0, 4);

  return <VideoDetails video={video} related={related} />;
}
