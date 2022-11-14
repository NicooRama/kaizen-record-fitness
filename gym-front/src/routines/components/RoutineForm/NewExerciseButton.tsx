import styled from "@emotion/styled";
import {NewItemButtonCard} from "../../../shared/lib/@consus/react-ui-v2/NewItemButtonCard";

export const NewExerciseButton = styled(NewItemButtonCard)`
  p {
    font-size: ${({theme}: any) => theme.font.size.sm}px;
  }
`
