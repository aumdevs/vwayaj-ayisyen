"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import { COMMUNITY_VIDEOS } from "@/content/videos";

function youtubeThumbnail(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  // Real YouTube thumbnail, shown before the click.
  return match ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : null;
}

export function CommunityVideos() {
  const [videoFilter, setVideoFilter] = useState<"Tout" | "Brezil" | "Chili">("Tout");
  const visibleVideos = COMMUNITY_VIDEOS.filter(
    (video) => videoFilter === "Tout" || video.country === videoFilter || video.country === "Tou de"
  );

  return (
    <section aria-labelledby="videos-title" className="videos-page" id="videyo">
      <h1 id="videos-title">Videyo moun k ap pale</h1>
      <p className="simple-videos-intro">
        Ayisyen k ap viv Brezil ak Chili ap eksplike lavi a. Klike sou yon videyo pou w gade l.
      </p>
      <div className="simple-video-filters" aria-label="Filtre videyo yo">
        {(["Tout", "Brezil", "Chili"] as const).map((filter) => (
          <button
            aria-pressed={videoFilter === filter}
            className={`simple-video-filter simple-video-filter-${filter.toLowerCase()}`}
            key={filter}
            onClick={() => setVideoFilter(filter)}
            type="button"
          >
            {filter.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="simple-video-list">
        {visibleVideos.map((video) => {
          const thumbnail = youtubeThumbnail(video.url);
          return (
            <a
              className={`simple-video-card simple-video-${video.country === "Chili" ? "chile" : "brazil"}`}
              href={video.url}
              key={video.url}
              rel="noreferrer"
              target="_blank"
            >
              <span className="simple-video-thumb">
                {thumbnail ? (
                  // Real YouTube thumbnail, shown before the click.
                  <Image alt="" fill sizes="(max-width: 767px) 100vw, 44rem" src={thumbnail} />
                ) : null}
                <span aria-hidden="true" className="simple-video-play">
                  <Play size={26} />
                </span>
                <span className="simple-video-kicker">{video.country.toUpperCase()}</span>
              </span>
              <span className="simple-video-copy">
                <strong>{video.title}</strong>
                <small>{video.language} • YouTube</small>
              </span>
            </a>
          );
        })}
      </div>
      <p className="simple-videos-note">
        Videyo yo bay oryantasyon. Pou papye ak demach, verifye toujou nan sous ofisyèl yo.
      </p>
    </section>
  );
}
