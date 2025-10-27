import { useState , useEffect } from "react";
import "./MoodSongs.css";

const MoodSongs = ({ mood, Songs }) => {
  const [isPlaying, setIsPlaying] = useState(null);

  // Handle play/pause button click
  const handlePlayPause = (index) => {
    if (isPlaying === index) {
      setIsPlaying(null);
    } else {
      setIsPlaying(index);
    }
  };

  // Auto-play first song when Songs are loaded
  useEffect(() => {
    if (Songs && Songs.length > 0) {
      const randomIndex = Math.floor(Math.random() * Songs.length);
      setIsPlaying(randomIndex);
    }
  }, [Songs]);

  return (
    <div className="mood-songs">
      <h1>Recommended Songs</h1>

      <h2>{mood && `Your Mood Is ${mood}`}</h2>

      {Songs.map((song, index) => (
        <div className="song" key={index}>
          <div className="title">
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
          </div>

          <div className="play-pause-button">
            {isPlaying === index && (
              <audio
                src={song.audio}
                style={{
                  display: "nome",
                }}
                autoPlay={isPlaying === index}
              ></audio>
            )}

            <button onClick={() => handlePlayPause(index)}>
              {isPlaying === index ? (
                <i className="ri-pause-line"></i>
              ) : (
                <i className="ri-play-circle-fill"></i>
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MoodSongs;
