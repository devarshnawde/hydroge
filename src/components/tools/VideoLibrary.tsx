"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { videoCategories, videos } from "@/content/media";
import { ButtonLink, cx, Pending } from "@/components/ui";

export function VideoLibrary() {
  const [cat, setCat] = useState<string>("all");
  const [playing, setPlaying] = useState<string | null>(null);
  const list = videos.filter((v) => cat === "all" || v.category === cat);

  return (
    <div>
      <div role="group" aria-label="Filter videos" className="flex flex-wrap gap-2">
        {[{ id: "all", label: "All videos" }, ...videoCategories].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={cat === c.id}
            onClick={() => setCat(c.id)}
            className={cx("min-h-10 rounded-md border px-3 text-[0.95rem] font-medium", cat === c.id ? "border-basalt-800 bg-basalt-800 text-white" : "border-gel-300 bg-white hover:border-basalt-500")}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {list.length === 0 ? (
          <Pending
            title={videos.length === 0 ? "Sarovar's video library is being added" : "No videos in this category yet"}
            action={<ButtonLink variant="secondary" href="/contact/?type=field-trial">Request an on-farm demonstration</ButtonLink>}
          >
            {videos.length === 0
              ? "Existing Sarovar Hydrogel YouTube demonstrations, farmer videos and Hindi & Marathi explainers will appear here once the channel links are confirmed. Until then, our team can arrange a demonstration on your farm."
              : "Choose another category, or ask for a demonstration."}
          </Pending>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((v) => (
              <li key={v.id}>
                <div className="aspect-video overflow-hidden rounded-md bg-basalt-800">
                  {playing === v.id ? (
                    <iframe
                      className="size-full"
                      src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1`}
                      title={v.title}
                      allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button type="button" onClick={() => setPlaying(v.id)} className="group relative size-full" aria-label={`Play ${v.title}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" className="size-full object-cover opacity-80 group-hover:opacity-100" loading="lazy" />
                      <span className="absolute inset-0 m-auto flex size-14 items-center justify-center rounded-full bg-white/95">
                        <Play aria-hidden className="ml-1 size-6 text-basalt-900" />
                      </span>
                    </button>
                  )}
                </div>
                <p className="mt-2 font-semibold">{v.title}</p>
                {v.language && <p className="text-sm text-basalt-500">{v.language}</p>}
                <a className="link text-sm" href={`https://www.youtube.com/watch?v=${v.youtubeId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
