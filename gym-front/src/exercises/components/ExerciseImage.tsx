/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Image} from "../exercise.interface";
import {useState} from "react";
import {css} from '@emotion/react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faImage} from '@fortawesome/free-regular-svg-icons';

interface Props {
    image: Image;
    name: string;
    className?: string;
}

const Container = styled.div<{ imageLoaded: boolean }>`
  max-width: 100%;
  min-height: 320px;
  object-fit: contain;
  display: flex;
  place-items: center;
  place-content: center;
  border-radius: ${({theme}: any) => theme.borderRadius}px;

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

const StyledImage = styled.img`
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
`


export const ExerciseImage = ({image, name, className}: Props) => {
    const [imageLoaded, setImageLoaded] = useState(false);

    return (<Container imageLoaded={imageLoaded} className={`exercise-image ${className}`}>
        <FontAwesomeIcon icon={faImage} size={'4x'}/>
        <StyledImage src={image?.storedUrl || image?.url || image?.file}
                     alt={name}
                     onLoad={() => setImageLoaded(true)}
                     onError={() => setImageLoaded(false)}
                     onClick={() => console.log('cliick')}
        >
        </StyledImage>
    </Container>)
};
