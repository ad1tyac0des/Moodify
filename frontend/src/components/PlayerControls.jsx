// src/components/PlayerControls.jsx

import { useState } from 'react';
import { IoPlay, IoPause, IoPlaySkipBack, IoPlaySkipForward, IoRepeat } from 'react-icons/io5';

const PlayerControls = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    const [progress, setProgress] = useState(50);

    const handlePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="bg-blue-800 w-full px-8 pt-4 pb-3 flex items-center justify-between fixed bottom-0 left-0">
            <div className=''>
                <h5 className='text-lg font-semibold text-gray-50'>Sunrise Serande</h5>
                <p className='text-gray-50'>Ava Carter</p>
            </div>

            <div className='flex flex-col items-center gap-2 w-1/2'>
                <div className="flex items-center justify-center gap-6 text-white">
                    {/* Skip Back */}
                    <button className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                        <IoPlaySkipBack size={18} />
                    </button>
                    {/* Play n Pause */}
                    <button
                        onClick={handlePlayPause}
                        className="bg-white text-black rounded-full p-3 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                    >
                        <audio className='' controls src="https://ik.imagekit.io/adytya/audio/68dbe0d4b0bfa20e8f4750c8_8utbihJPp"></audio>
                        {isPlaying ? <IoPause size={18} /> : <IoPlay className='ml-0.5' size={18} />}
                    </button>
                    {/* Skip Forward */}
                    <button className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                        <IoPlaySkipForward size={18} />
                    </button>
                </div>

                {/* Bottom controls: Progress bar and timestamps */}
                <div className="w-full max-w-2xl flex items-center gap-3 text-white">
                    <span className="text-xs text-gray-400">0:57</span>
                    <div className="w-full h-1 bg-blue-50/30 rounded-full cursor-pointer">
                        <div
                            className="h-1 bg-white rounded-full"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <span className="text-xs text-gray-400">2:19</span>
                </div>
            </div>

            <div>
                {/* Loop */}
                <button className="text-blue-50/50 hover:text-white transition-colors p-2 border rounded-full cursor-pointer">
                    <IoRepeat size={23} />
                </button>
            </div>

        </div>
    );
};

export default PlayerControls;