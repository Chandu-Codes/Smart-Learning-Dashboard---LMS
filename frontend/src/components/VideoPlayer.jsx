import { useState, useRef } from 'react';
import ReactPlayer from 'react-player';

const VideoPlayer = ({ url, title, onEnded }) => {
    const [playing, setPlaying] = useState(false);
    const playerRef = useRef(null);

    const handleEnded = () => {
        setPlaying(false);
        if (onEnded) {
            onEnded();
        }
    };

    return (
        <div className="video-container relative">
            <div className="video-player-header">
                <h3>{title}</h3>
            </div>

            <div className="video-player-wrapper">
                <ReactPlayer
                    ref={playerRef}
                    url={url}
                    width="100%"
                    height="100%"
                    playing={playing}
                    controls={true}
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={handleEnded}
                    config={{
                        youtube: {
                            playerVars: { showinfo: 1, rel: 0 }
                        }
                    }}
                />
            </div>
        </div>
    );
};

export default VideoPlayer;
