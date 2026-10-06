import styled, {css} from "styled-components";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faImage} from "@fortawesome/free-regular-svg-icons";
import {useState} from "react";
import {Exercise, Media} from "../../../exercises/exercise.interface";

const ImageHeaderContainer = styled.div<{ hasImage: boolean }>`
    position: relative;
    width: 100%;
    height: 180px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({theme}: any) => theme.colors.gray.darken};

    ${({hasImage}) => !hasImage && css`
        svg {
            font-size: 48px;
            color: ${({theme}: any) => theme.colors.gray.dark};
        }
    `}
    
    @media (min-width: 768px) {
        height: 100%;
        border-right: 1px solid ${({theme}: any) => theme.colors.border};
    }
`;

const ExerciseImg = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    //
    @media (min-width: 768px) {
        box-sizing: border-box;
        padding: 0 ${({theme}: any) => theme.spacing.sm}px;
        background-color: white;
    }
`;

const Overlay = styled.div`
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: ${({theme}: any) => theme.spacing.sm}px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
    display: flex;
    align-items: flex-end;
    gap: ${({theme}: any) => theme.spacing.xs}px;

    @media (min-width: 768px) {
        display: none;
        //top: 0;
        //width: 4px;
        //margin-left: auto;
        //background: linear-gradient(to right, transparent, rgba(0, 0, 0, 0.8));
    }
`;

export interface ExerciseImageHeaderProps {
    exercise: Exercise;
    children?: React.ReactNode;
    className?: string;
}

export const ExerciseImageHeader = ({exercise, children, className}: ExerciseImageHeaderProps) => {
    const image = exercise.images?.[0];
    const imageSrc = image?.storedUrl || image?.url || image?.file;
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <ImageHeaderContainer hasImage={!!imageSrc} className={className}>
            {imageSrc ? (
                <>
                    {!imageLoaded && <FontAwesomeIcon icon={faImage}/>}
                    <ExerciseImg
                        src={imageSrc}
                        alt={exercise.name}
                        onLoad={() => setImageLoaded(true)}
                        style={!imageLoaded ? {display: 'none'} : undefined}
                    />
                </>
            ) : (
                <FontAwesomeIcon icon={faImage}/>
            )}
            <Overlay>
                {children}
            </Overlay>
        </ImageHeaderContainer>
    );
};
