"use client";

import { useState } from "react";
import { ArrowSquareOut, Play } from "@phosphor-icons/react";
import type { VideoEmbedItem } from "@/lib/content";

export function VideoTheatre({
  videos,
}: {
  videos: readonly VideoEmbedItem[];
}) {
  const [selectedId, setSelectedId] = useState(videos[0]?.id ?? "");
  const [loadedVideoId, setLoadedVideoId] = useState<string | null>(null);

  const active = videos.find((v) => v.id === selectedId) ?? videos[0];
  if (!active) return null;

  const isPlaying = loadedVideoId === active.id;
  const thumbnailUrl = `https://i.ytimg.com/vi/${active.youtubeId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`;
  const watchUrl = active.isShort
    ? `https://www.youtube.com/shorts/${active.youtubeId}`
    : `https://www.youtube.com/watch?v=${active.youtubeId}`;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* Main stage */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-dim)] bg-[var(--bg-plate)] lg:col-span-7">
        <div className="p-2 pb-0">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[var(--bg-void)]">
            {isPlaying ? (
              <iframe
                key={active.youtubeId}
                src={embedUrl}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setLoadedVideoId(active.id)}
                aria-label={`Play video: ${active.title} by ${active.speaker}`}
                className="group relative flex h-full w-full items-center justify-center overflow-hidden text-left"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumbnailUrl}
                  alt=""
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-75 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] group-hover:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-active:scale-[0.98]"
                >
                  <Play weight="fill" className="ml-0.5 h-6 w-6" />
                </span>
                <span className="sr-only">Load YouTube video</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="space-y-1">
            <p className="title-2 text-[var(--text-primary)]">{active.title}</p>
            <p className="caption-2 text-[var(--text-muted)]">
              {active.speaker} &mdash; {active.source}
            </p>
          </div>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button-sm inline-flex min-h-10 items-center gap-2 text-[var(--accent-soft)] underline-offset-4 hover:underline"
          >
            <span>Open on YouTube</span>
            <ArrowSquareOut weight="regular" aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Playlist */}
      <div className="lg:col-span-5">
        <p className="caption-4 mb-3 text-[var(--text-muted)]">
          Select a talk to load in the player:
        </p>
        <ul className="divide-y divide-[var(--border-dim)] overflow-hidden rounded-2xl border border-[var(--border-dim)] bg-[var(--bg-plate)]">
          {videos.map((video) => {
            const isCurrent = video.id === active.id;
            return (
              <li key={video.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(video.id);
                    setLoadedVideoId(null);
                  }}
                  aria-current={isCurrent ? "true" : undefined}
                  className={`flex min-h-16 w-full flex-col items-start justify-between gap-2.5 px-4 py-4 text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:flex-row sm:gap-3 ${
                    isCurrent
                      ? "bg-[var(--bg-raised)]"
                      : "hover:bg-[var(--bg-raised)]/60"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                        isCurrent
                          ? "bg-[var(--accent)]"
                          : "bg-[var(--border-mid)]"
                      }`}
                    />
                    <div className="space-y-1">
                      <p
                        className={`title-3 leading-snug ${
                          isCurrent
                            ? "text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {video.title}
                      </p>
                      <p className="caption-5 text-[var(--text-muted)]">
                        {video.speaker}
                      </p>
                    </div>
                  </div>
                  <span className="ml-5 shrink-0 rounded-md border border-[var(--border-dim)] bg-[var(--bg-void)] px-2 py-1 caption-4 text-[var(--accent-soft)] sm:ml-0">
                    {video.useFor}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
