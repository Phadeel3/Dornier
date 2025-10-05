import { VideoHTMLAttributes } from 'react';

export default function AppAnimatedLogo(props: VideoHTMLAttributes<HTMLVideoElement>) {
    return (
        <video
            {...props}
            autoPlay
            loop
            muted
            playsInline
            // width={props.width || 360} // default size
        >
            <source src="/Dornier-Flying-Goose.webm" type="video/webm" />
            <source src="/Dornier-Flying-Goose.mp4" type="video/mp4" /> {/* fallback */}
            Your browser does not support the video tag.
        </video>
    );
}
