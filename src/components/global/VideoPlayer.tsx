import React, { useRef, useState } from 'react';
import { cn } from '../../lib/utils';
import playIcon from '../../assets/images/logos/navix-play.svg';

interface VideoPlayerProps {
  videoSrc: string;
  posterSrc: string;
  className?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoSrc,
  posterSrc,
  className,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleVideoClick = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  return (
    <div className={cn('relative', className)}>
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        preload='metadata'
        className='w-full h-auto rounded-[20px] object-cover cursor-pointer'
        onEnded={handlePause}
        onPause={handlePause}
        onClick={handleVideoClick}
      >
        <img src={posterSrc} alt='NavixAI Screenshot' />
      </video>
      {!isPlaying && (
        <button
          onClick={handlePlayClick}
          className='absolute inset-0 flex items-center justify-center rounded-[20px] bg-black bg-opacity-0 hover:bg-opacity-10 transition-opacity'
          aria-label='Play Video'
        >
          <div className='bg-[#c2996c] rounded-full p-1.5'>
            <img
              src={playIcon.src}
              alt='Play Button'
              className='w-12 sm:w-16 lg:w-20 h-auto drop-shadow-lg'
            />
          </div>
        </button>
      )}
    </div>
  );
};
