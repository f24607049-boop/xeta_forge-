/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';

export const HeroVideoBackdrop: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [allowVideo, setAllowVideo] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const saveData = Boolean(connection?.saveData);

    if (reducedMotion || saveData) {
      setAllowVideo(false);
    }
  }, []);

  useEffect(() => {
    if (!allowVideo) return;
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const tryPlay = () => {
      if (document.hidden) return;
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Ignore autoplay restriction if browser blocks un-interacted playback
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries[0]?.isIntersecting ?? true;
        if (inView) {
          tryPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (!video.paused) video.pause();
      } else {
        tryPlay();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    tryPlay();

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [allowVideo]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
    >
      {/* Fast-start optimized MP4 background loop with instant poster & original fallback */}
      {allowVideo ? (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/assets/aistudio/hero-waves-poster.webp"
          disablePictureInPicture
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/assets/aistudio/hero-waves.mp4" type="video/mp4" />
          <source
            src="/assets/aistudio/Geometric_gradient_waves_moving_422faa05_e5c25d24.mp4"
            type="video/mp4"
          />
        </video>
      ) : (
        <img
          src="/assets/aistudio/hero-waves-poster.webp"
          alt=""
          width={960}
          height={540}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Light left cream tint to keep hero copy sharp while leaving waves & gears vivid */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FBF7F0]/72 via-[#FBF7F0]/28 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBF7F0] to-transparent" />
    </div>
  );
};

export default HeroVideoBackdrop;
