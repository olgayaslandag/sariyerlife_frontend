import { fetchVideos } from "@/lib/backend";
import VideoItem from "@/data/content";
import Link from "next/link";

export const revalidate = 300;

export default async function VideosPage() {
  const videos = await fetchVideos();

  return (
    <div className="container" style={{ padding: "3rem 0" }}>
      <div className="hero-section">
        <h1 className="text-4xl font-bold text-navy mb-6">Videolar</h1>
        <p className="text-xl text-muted mb-8">
          Sarıyer'in en son videolarını keşfet. Haberler, etkinlikler ve mekanlar videolarıyla zenginleştirilmiştir.
        </p>
      </div>

      <div className="video-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <Link key={video.id} href={`/videolar/${video.id}`} className="block">
            <div className="video-card h-64 bg-gray-800 rounded-xl overflow-hidden shadow-sm">
              <div className="relative">
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={video.href}
                    alt={video.title || "Video"}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white truncate">{video.title}</h3>
                <p className="text-sm text-gray-300 mt-1">
                  {new Date(video.datetime).toLocaleDateString("tr-TR")}
                </p>
              </div>
              <div className="flex justify-between items-center p-3">
                <span className="text-xs font-bold text-gold">{video.tone}</span>
                <span className="text-xs text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}