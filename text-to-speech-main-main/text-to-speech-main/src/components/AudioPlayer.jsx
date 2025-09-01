import { useEffect, useState, useRef } from "react";
import { AiFillPlayCircle } from 'react-icons/ai';
import { BsPauseCircleFill } from 'react-icons/bs';
import { BiSolidDownload } from 'react-icons/bi';

const AudioPlayer = ({ audioFile }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef();
  const progressBarRef = useRef();

  useEffect(() => {
    if (audioFile) {
      const audioURL = URL.createObjectURL(audioFile);
      const audio = audioRef.current;
      audio.src = audioURL;

      audio.addEventListener('loadeddata', () => {
        setDuration(audio.duration);
      });

      audio.addEventListener('timeupdate', updateProgressBar);

      return () => {
        URL.revokeObjectURL(audioURL);
      };
    }
  }, [audioFile]);

  const updateProgressBar = () => {
    const audio = audioRef.current;
    const progress = (audio.currentTime / audio.duration) * 100;
    setCurrentTime(audio.currentTime);
    progressBarRef.current.style.width = `${progress}%`;
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const downloadAudio = () => {
    const audioURL = URL.createObjectURL(audioFile);
    const link = document.createElement('a');
    link.href = audioURL;
    link.download = 'audio.mp3';
    link.click();
  };

  return (
    <div className="audio-container">
      <audio ref={audioRef} />
      <div className="progress-container">
        <div
          ref={progressBarRef}
          className="progress-bar"
          style={{ width: `${(currentTime / duration) * 100}%` }}
        />
      </div>
      <div>
        <button className="audio-button" disabled={!audioFile} onClick={togglePlay}>
          {isPlaying ? (
            <BsPauseCircleFill className="icons-btn" />
          ) : (
            <AiFillPlayCircle className="icons-btn" />
          )}
        </button>
        <button className="audio-button" disabled={!audioFile} onClick={downloadAudio}>
          <BiSolidDownload className="icons-btn" />
        </button>
      </div>
    </div>
  );
};

export default AudioPlayer;
