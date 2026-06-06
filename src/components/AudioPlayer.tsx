/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Download } from 'lucide-react';

interface AudioPlayerProps {
  urls: string[];
  title: string;
}

export const AudioPlayer = React.memo(({ urls, title }: AudioPlayerProps) => {
  const [currentPartIndex, setCurrentPartIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (currentPartIndex < urls.length - 1) {
        setCurrentPartIndex(prev => prev + 1);
        // We need to wait for the src to update and then play
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentPartIndex, urls]);

  // Auto-play next part when index changes
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed:", e));
    }
  }, [currentPartIndex, isPlaying]);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const downloadAudio = () => {
    urls.forEach((url, idx) => {
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title}_Part${idx + 1}.wav`;
      link.click();
    });
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#5A5A40]/5 w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-6">
          <button 
            onClick={toggleAudio}
            className="w-16 h-16 bg-[#5A5A40] text-white rounded-full flex items-center justify-center hover:bg-[#4A4A30] transition-all shadow-lg hover:scale-105 active:scale-95"
          >
            {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
          </button>
          <div>
            <h3 className="text-xl font-serif italic text-[#5A5A40]">听力音频播放器</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-mono rounded uppercase tracking-wider">
                Part {currentPartIndex + 1} / {urls.length}
              </span>
              <p className="text-sm text-[#5A5A40]/60">
                {formatTime(currentTime)} / {formatTime(duration)}
              </p>
            </div>
          </div>
        </div>
        <button 
          onClick={downloadAudio}
          className="flex items-center gap-2 px-4 py-2 text-[#5A5A40] hover:bg-[#5A5A40]/5 rounded-full transition-colors border border-[#5A5A40]/10"
          title="下载全部音频"
        >
          <Download className="w-4 h-4" />
          <span className="text-sm font-medium">下载音频</span>
        </button>
      </div>
      
      <audio ref={audioRef} src={urls[currentPartIndex]} className="hidden" />
      
      <div className="space-y-4">
        <div className="h-2 bg-[#5A5A40]/10 rounded-full overflow-hidden cursor-pointer relative"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const pct = x / rect.width;
            if (audioRef.current) {
              audioRef.current.currentTime = pct * duration;
            }
          }}
        >
          <div 
            className="h-full bg-[#5A5A40] transition-all duration-100"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          />
        </div>
        
        <div className="flex justify-between text-[10px] font-mono text-[#5A5A40]/40 uppercase tracking-widest">
          <span>Start</span>
          <div className="flex gap-4">
            {urls.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentPartIndex(idx);
                  setIsPlaying(true);
                }}
                className={`transition-colors ${currentPartIndex === idx ? 'text-[#5A5A40] font-bold underline underline-offset-4' : 'hover:text-[#5A5A40]'}`}
              >
                Part {idx + 1}
              </button>
            ))}
          </div>
          <span>End</span>
        </div>
      </div>
    </div>
  );
});

AudioPlayer.displayName = 'AudioPlayer';
