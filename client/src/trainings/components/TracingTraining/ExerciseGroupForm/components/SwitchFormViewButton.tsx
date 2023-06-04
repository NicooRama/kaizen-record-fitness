/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {IconButton, mobileMediaQuery} from "@consus/react-ui-v2";
import {faList} from "@fortawesome/free-solid-svg-icons";
import {faWpforms} from "@fortawesome/free-brands-svg-icons";

export interface ExerciseFormView {
    id: string;
    text: string;
    changeTo: string;
    icon: any;
}
export const exerciseFormViews = {
    form: {
        id: 'form',
        text: 'Ver instrucciones',
        changeTo: 'instructions',
        icon: faList
    },
    instructions: {
        id: 'instructions',
        text: 'Ver formulario',
        changeTo: 'form',
        icon: faWpforms
    }
}

export const SwitchFormViewButton = styled(IconButton)`
  padding: 0;
  border: 0;
  width: fit-content;

  &:focus {
    box-shadow: none;
  }

  ${mobileMediaQuery} {
    &.with-children {
      width: fit-content;
    }
  }
`
