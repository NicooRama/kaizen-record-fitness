/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {VideoFrame} from "@consus/react-ui-v2";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faVideo} from "@fortawesome/free-solid-svg-icons";

interface Props {
    video: string;
}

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
        {matchYoutubeUrl(video) ? <VideoFrame videoUrl={video}/> : <VideoIcon icon={faVideo} size={'4x'}/> }
    </>)
};
