import styled from 'styled-components';
import {VideoFrame} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

interface Props {
    video: string;
    videoRef?: React.RefObject<HTMLVideoElement | null>;
}

const StyledVideo = styled.video`
    border-radius: 4px;
`


const matchYoutubeUrl = (url: string) => {
    const p = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(?:\S+)?$/;
    try {
        if(url.match(p)){
            return url.match && url.match(p) && (url.match(p) as any)[1];
        }
    } catch (error) {
        console.error('Error matching YouTube URL:', error);
        return false;
    }
    return false;
}

export const ExerciseVideo = ({video, videoRef}: Props) => {
    return (<>
    {/**@ts-ignore**/}
        {matchYoutubeUrl(video) ? <VideoFrame videoUrl={video}/> :  <StyledVideo src={video} width="100%" height="100%" controls ref={videoRef}/>}
    </>)
};
