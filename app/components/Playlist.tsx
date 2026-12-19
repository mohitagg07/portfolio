"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "../utils/youtube";

const month = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

// Leave the channel metadata intact and omit trailing hashtags in the portfolio.
function displayTitle(title: string) {
  const label = title.replace(/(?<![\p{L}\p{N}])#\S*(?:\s+#\S*)*\s*$/u, "").trim() || title.trim();
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export default function Playlist({ videos }: { videos: Video[] }) {
  const [selected, setSelected] = useState(0);
  const current = videos[selected] ?? videos[0];
  return (
    <div className="playlist">
      <a className="watch" href={current.url} target="_blank" rel="noopener noreferrer"
        aria-label={`Watch ${displayTitle(current.title)} on YouTube`}>
        {/* YouTube provides fixed-size thumbnails. Do not proxy them through the app. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={current.videoId} alt="" loading="lazy" decoding="async" width="480" height="360"
          src={current.thumbnail || `https://i.ytimg.com/vi/${current.videoId}/hqdefault.jpg`}
          onError={(event) => {
            const image = event.currentTarget;
            if (image.src.endsWith("/hqdefault.jpg")) image.hidden = true;
            else image.src = `https://i.ytimg.com/vi/${current.videoId}/hqdefault.jpg`;
          }} />
        <span><Play fill="currentColor" size={18} aria-hidden="true" /> Watch on YouTube</span>
      </a>
      <ol aria-label="Choose a video">
        {videos.map((video, index) => (
          <li key={video.videoId}>
            <button type="button" onClick={() => setSelected(index)} aria-pressed={current.videoId === video.videoId}>
              <span className="clip-number" aria-hidden="true">0{index + 1}</span>
              <span>
                <small className="eyebrow">
                  {Number.isFinite(Date.parse(video.publishedAt)) && month.format(new Date(video.publishedAt))}
                  {video.viewCount >= 1000 && ` · ${video.viewCount.toLocaleString("en-IN")} views`}
                </small>
                {displayTitle(video.title)}
              </span>
              <Play size={16} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
