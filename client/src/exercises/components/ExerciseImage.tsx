
import styled from 'styled-components';
import {Media} from "../exercise.interface";
import {useEffect, useState} from "react";
import {css} from 'styled-components';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faImage} from '@fortawesome/free-regular-svg-icons';

interface Props {
    image: Media;
    name: string;
    fit?: 'cover' | 'contain';
    className?: string;
}

const Container = styled.div<{ imageLoaded: boolean }>`
  width: 100%;
  min-height: 320px;
  display: flex;
  align-items: center;
  place-content: center;
  place-items: center;
  justify-content: center;
  border-top-right-radius: ${({theme}: any) => theme.borderRadius}px;
  border-top-left-radius: ${({theme}: any) => theme.borderRadius}px;
  overflow: hidden;

  svg {
    path {
      fill: ${({theme}: any) => theme.colors.gray.dark}
    }
  }
  
  ${({imageLoaded}) =>
          imageLoaded ? css`
            svg {
              display: none
            }
          ` : css`
            img {
              display: none
            }
          `
  }
`

const StyledImage = styled.img<{ isLoading: boolean, hasError?: boolean, fit?: 'cover' | 'contain' }>`
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  min-height: 320px;
  object-fit: ${({fit}) => fit || 'cover'};
  
  ${({ isLoading, hasError }) => (isLoading || hasError) && css`
    display: none !important;
  `}
`


export const ExerciseImage = ({image, name, fit, className}: Props) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [prevImage, setPrevImage] = useState(image);

    useEffect(() => {
        if (image !== prevImage) {
            setImageLoaded(false);
            setHasError(false);
            setPrevImage(image);
        }
    }, [image, prevImage])

    return (<Container imageLoaded={imageLoaded} className={`exercise-image ${className}`}>
        {!imageLoaded && <FontAwesomeIcon icon={faImage} size={'4x'}/>}
        <StyledImage src={image?.storedUrl || image?.url || image?.file}
                     alt={name}
                     isLoading={!imageLoaded}
                     hasError={hasError}
                     onLoad={() => {
                         setImageLoaded(true);
                     }}
                     onError={() => {
                         setHasError(true);
                     }}
                     fit={fit}
        >
        </StyledImage>
    </Container>)
};
