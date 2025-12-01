
import styled from 'styled-components';
import {ExerciseMedia} from "../ExerciseMedia";

export const ExerciseDetailsMedia = styled(ExerciseMedia)`
  .slide {
    display: flex;
    place-items: center;
    place-content: center;
    max-height: 450px;
    img {
      object-fit: contain;
    }
  }
`
