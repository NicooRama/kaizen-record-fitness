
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
    fullSize?: boolean;
}

const Container = styled.div<{ imageLoaded: boolean, fullSize?: boolean }>`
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

  ${({fullSize}) => fullSize && css`
      width: 100%;
      height: auto;
      min-height: unset;
  `}
`

const StyledImage = styled.img<{ isLoading: boolean, hasError?: boolean, fit?: 'cover' | 'contain', fullSize?: boolean }>`
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  min-height: 320px;
  object-fit: ${({fit}) => fit || 'cover'};
  
  ${({ isLoading, hasError }) => (isLoading || hasError) && css`
    display: none !important;
  `}

  ${({fullSize}) => fullSize && css`
      width: 100%;
      height: auto;
      min-height: unset;
  `}
`


export const ExerciseImage = ({image, name, fit, className, fullSize}: Props) => {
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

    return (<Container imageLoaded={imageLoaded} className={`exercise-image ${className}`} fullSize={fullSize}>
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
                     fullSize={fullSize}
        >
        </StyledImage>
    </Container>)
};
