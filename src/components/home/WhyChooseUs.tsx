import React, { useRef, useState } from "react";
import { Play, Pause, ArrowRight, ArrowLeft } from "lucide-react";

const reels = [
  "/src/assets/reels/1.mp4",
  "/src/assets/reels/2.mp4",
  "/src/assets/reels/3.mp4",
  "/src/assets/reels/4.mp4",
];

export const WhyChooseUs: React.FC = () => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [lockedIndex, setLockedIndex] = useState<number | null>(null);

  const playVideo = (index: number) => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === index) {
        v.play().catch(() => {});
        setPlayingIndex(index);
      } else {
        v.pause();
        v.currentTime = 0;
      }
    });
  };

  const pauseVideo = (index: number) => {
    const v = videoRefs.current[index];
    if (v) {
      v.pause();
      setPlayingIndex(null);
    }
  };

  const handleMouseEnter = (index: number) => {
    if (lockedIndex !== null && lockedIndex !== index) {
      setLockedIndex(null);
    }
    playVideo(index);
  };

  const handleMouseLeave = (index: number) => {
    if (lockedIndex === index) return;
    pauseVideo(index);
  };

  const handleClick = (index: number) => {
    setLockedIndex(index);
    playVideo(index);
  };

  return (
    <section className="my-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#1E1E24]">
          গ্রাহকদের ভালোবাসা
        </h2>
        <button className="flex items-center gap-1 text-xs sm:text-sm font-bold text-[#DC5200] hover:underline cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> স্লাইড করুন{" "}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 snap-x">
        {reels.map((url, index) => {
          const isPlaying = playingIndex === index;
          return (
            <div
              key={index}
              className="min-w-[160px] sm:min-w-[180px] aspect-[9/16] rounded-2xl overflow-hidden bg-black snap-start relative group cursor-pointer"
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={() => handleMouseLeave(index)}
              onClick={() => handleClick(index)}
            >
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                src={url}
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />

              <div
                className={`absolute inset-0 bg-black/40 transition-opacity duration-300 flex items-center justify-center ${
                  isPlaying
                    ? "opacity-0 group-hover:opacity-100"
                    : "opacity-100"
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  {isPlaying ? (
                    <Pause className="w-6 h-6 text-white fill-white" />
                  ) : (
                    <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
