import styled from 'styled-components';
import {VideoFrame} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

interface Props {
    video: string;
}

const StyledVideo = styled.video`
    border-radius: 4px;
`

const VideoIcon = styled(FontAwesomeIcon)`
  display: flex;
    place-self: center;
    path {
      fill: ${({theme}: any) => theme.colors.gray.dark}
    }
`

const matchYoutubeUrl = (url: string) => {
    const p = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(?:\S+)?$/;
    if(url.match(p)){
        return url.match && url.match(p) && (url.match(p) as any)[1];
    }
    return false;
}

export const ExerciseVideo = ({video}: Props) => {
    return (<>
        {matchYoutubeUrl(video) ? <VideoFrame videoUrl={video}/> :  <StyledVideo src={video} width="100%" height="100%" controls/>}
    </>)
};
