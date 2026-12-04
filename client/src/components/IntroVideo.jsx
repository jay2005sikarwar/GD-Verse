
import { useEffect, useRef } from 'react';

export default function IntroVideo({ onComplete }) {
    const videoRef = useRef(null);

    useEffect(() => {
        videoRef.current?.play().catch(() => onComplete());
    }, [onComplete]);

    return (
        <div className="intro-container">
            <video
                ref={videoRef}
                src="/intro.mp4"
                autoPlay
                muted
                playsInline
                onEnded={onComplete}
                onError={onComplete}
            />
        </div>
    );
}
