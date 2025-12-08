import styled from "styled-components";
import {mobileMediaQuery} from "@consus/react-ui";

export const ExerciseContent = styled.div`
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;

  .carousel .slide img, .exercise-image {
    //min-height: auto;
    //min-width: auto;
    //width: auto;
    //max-height: 184px;
  }

  img {
    //max-height: 184px;
    //width: auto;
    //min-width: auto;
    //height: auto;
    //max-width: 100%;
  }
  
  .exercise-media {
    .exercise-image {
      //img {
      //  max-height: 184px;
      //  width: auto;
      //  min-width: auto;
      //  height: auto;
      //  max-width: 100%;
      //}
    }
  }
  
  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`
