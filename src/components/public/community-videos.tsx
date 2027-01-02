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
      <header className="videos-hero">
        <Image
          alt=""
          className="videos-hero-image"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 44rem"
          src="/images/editorial/hero-community.png"
        />
        <span aria-hidden="true" className="videos-hero-shade" />
        <div className="videos-hero-copy">
          <p className="videos-hero-kicker">
            <Play aria-hidden="true" size={17} /> Brezil • Chili
          </p>
          <p className="videos-masthead-kicker">Gade. Konprann. Prepare.</p>
          <h1 id="videos-title">Videyo</h1>
          <p className="simple-videos-intro videos-hero-lead">
            Isit la w ap jwenn videyo k ap ede w konprann pi byen.
          </p>
          <p className="videos-hero-help">Klike sou yon videyo. W ap gade l sou YouTube.</p>
        </div>
      </header>
      <div className="simple-video-filters" aria-label="Chwazi peyi a">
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
                  <Image
                    alt="Videyo pou Ayisyen sou vwayaj Brezil ak Chili"
                    fill
                    sizes="(max-width: 767px) 100vw, 44rem"
                    src={thumbnail}
                    unoptimized
                  />
                ) : null}
                <span className="simple-video-play">
                  <Play aria-hidden="true" size={22} />
                  Gade videyo a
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
        Videyo yo ede ou konprann. Men pou papye, toujou verifye sou paj ofisyèl yo anvan ou aji.
      </p>
    </section>
  );
}
