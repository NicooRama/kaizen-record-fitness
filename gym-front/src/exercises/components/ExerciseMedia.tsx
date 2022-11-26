/** @jsxImportSource @emotion/react */
import {Carousel} from "../../shared/lib/@consus/react-ui-v2/Carousel";
import {ExerciseImage} from "./ExerciseImage";
import {Exercise} from "../exercise.interface";
import {VideoFrame} from "@consus/react-ui-v2";

interface Props {
    exercise: Exercise;
    className?: string;
}

export const ExerciseMedia = ({exercise, className = ''}: Props) => {
    const imagesMedia = exercise.images.map((image, i) => <ExerciseImage key={`${exercise.name + i}`} image={image} name={exercise.name}/>);
    const videosMedia = exercise.videos.map((video, i) => <VideoFrame key={`${exercise.name + imagesMedia.length + i}`} className={'exercise-video'} videoUrl={video}/>);

    const medias = [...imagesMedia, ...videosMedia];

    return (<>
        {
            medias.length !== 0 ? <Carousel showIndicators={medias.length > 1} className={`exercise-media ${className}`}>
                {medias}
            </Carousel> : <ExerciseImage image={{url: ''}} name={exercise.name}/>
        }
    </>)
};
