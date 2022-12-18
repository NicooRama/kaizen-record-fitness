/** @jsxImportSource @emotion/react */
import {Carousel} from "../../shared/lib/@consus/react-ui-v2/Carousel";
import {ExerciseImage} from "./ExerciseImage";
import {Exercise} from "../exercise.interface";
import {useToggle, VideoFrame} from "@consus/react-ui-v2";
import {ZoomModal} from "../../shared/lib/@consus/react-ui-v2/ZoomModal";
import {useState} from "react";

interface Props {
    exercise: Exercise;
    className?: string;
}

export const ExerciseMedia = ({exercise, className = ''}: Props) => {
    const [modalOpen, {toggle, turnOff}]: any = useToggle(false);
    const imagesMedia = exercise.images.map((image, i) => <ExerciseImage key={`${exercise.name + i}`} image={image} name={exercise.name}/>);
    const videosMedia = exercise.videos.map((video, i) => <VideoFrame key={`${exercise.name + imagesMedia.length + i}`} className={'exercise-video'} videoUrl={video}/>);
    const [modalContent, setModalContent] = useState<any>(null);

    const medias = [...imagesMedia, ...videosMedia];

    const updateModalContent = (index: number, item: any) => {
        setModalContent(item);
        toggle();
    }

    return (<>
        <ZoomModal title={exercise.name}
                   onClose={turnOff}
                   open={modalOpen}
        >
            {modalContent ? modalContent : <div/>}
        </ZoomModal>
        {
            medias.length !== 0 ? <Carousel showIndicators={medias.length > 1} className={`exercise-media ${className}`}
                                            onClickItem={updateModalContent}
            >
                {medias}
            </Carousel> : <ExerciseImage image={{url: ''}} name={exercise.name}/>
        }
    </>)
};
