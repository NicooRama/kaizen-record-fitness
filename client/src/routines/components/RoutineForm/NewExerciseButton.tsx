import styled from "styled-components";
import {NewItemButtonCard} from "../../../shared/lib/@consus/react-ui/NewItemButtonCard";

export const NewExerciseButton = styled(NewItemButtonCard)`
  p {
    font-size: ${({theme}: any) => theme.font.size.sm}px;
  }
`
