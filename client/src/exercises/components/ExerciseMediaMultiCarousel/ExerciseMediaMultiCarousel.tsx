import Carousel from "react-multi-carousel"
import 'react-multi-carousel/lib/styles.css';
import { Exercise } from "../../exercise.interface";
import { ExerciseImage } from "../ExerciseImage";
import { FlexContainer, useToggle } from "@consus/react-ui";
import styled from "styled-components";
import { ExerciseVideo } from "../ExerciseForm/ExerciseVideo";
import { useState } from "react";
import { ZoomModal } from "../../../shared/lib/@consus/react-ui/ZoomModal";

export interface ExerciseMediaMultiCarouselProps {
    exercise: Exercise;
}

// "react-multi-carousel-item react-multi-carousel-item--active "
// 
const ExerciseDetailsImage = styled(ExerciseImage)`
      border-radius: ${({ theme }: any) => theme.borderRadius}px;
`

const StyledCarousel = styled(Carousel)`
    justify-content: center;
    li {
        display: flex;
        align-items: center;
        justify-items: center;
        &:not(.react-multi-carousel-item--active) {
            opacity: 0.8;
            transform: scale(0.7); //mejorar
        }
    }
`

function centerFirstElement(array) {
    if (!array || array.length <= 1) return array?.slice() || [];
    const half = Math.floor(array.length / 2);
    const pivot = array.length - half;
    return [
        ...array.slice(pivot),
        ...array.slice(0, pivot)
    ];
}

export const ExerciseMediaMultiCarousel = ({
    exercise
}) => {
    const [modalOpen, { toggle, turnOff }]: any = useToggle(false);

    const images = centerFirstElement(exercise.images);
    const [modalContent, setModalContent] = useState<any>(null);

    const updateModalContent = (item: any) => {
        setModalContent(item);
        toggle();
    }
    return (<>
        <ZoomModal title={exercise.name}
            onClose={turnOff}
            open={modalOpen}
        >
            {modalContent ? modalContent : <div />}
        </ZoomModal>
        <StyledCarousel
            additionalTransfrom={0}
            arrows
            autoPlaySpeed={3000}
            centerMode={true}
            className=""
            containerClass="container-with-dots"
            dotListClass=""
            draggable
            focusOnSelect={false}
            infinite={false}
            itemClass=""
            keyBoardControl
            minimumTouchDrag={80}
            pauseOnHover
            renderArrowsWhenDisabled={false}
            renderButtonGroupOutside={false}
            renderDotsOutside={false}
            responsive={{
                desktop: {
                    breakpoint: {
                        max: 3000,
                        min: 1024
                    },
                    items: 3,
                    partialVisibilityGutter: 40
                },
                mobile: {
                    breakpoint: {
                        max: 464,
                        min: 0
                    },
                    items: 1,
                    partialVisibilityGutter: 30
                },
                tablet: {
                    breakpoint: {
                        max: 1024,
                        min: 464
                    },
                    items: 2,
                    partialVisibilityGutter: 30
                }
            }}
            rewind={false}
            rewindWithAnimation={false}
            rtl={false}
            shouldResetAutoplay
            showDots={false}
            sliderClass=""
            slidesToSlide={1}
            swipeable
        >
            {
                images.map((image, i) => {
                    const render = <ExerciseDetailsImage key={`${exercise.name + i}`} image={image} name={exercise.name} />;
                    return (<FlexContainer padding='sm' onClick={() => updateModalContent(render)}>
                        {render}
                    </FlexContainer>)
                })
            }
            {
                exercise.videos.map((video, i) => {
                    const render = <ExerciseVideo key={`${exercise.name + i}`} video={video.storedUrl || video.url} />
                    return (
                        <FlexContainer padding='sm' onClick={() => updateModalContent(render)}>
                            {render}
                        </FlexContainer>
                    )
                })
            }
        </StyledCarousel>
    </>)
}