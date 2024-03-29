import styled from "styled-components";
import {Button} from "@consus/react-ui";

export const CleanButton = styled(Button)`
  width: fit-content;
`
CleanButton.defaultProps = {
    variant: 'secondary',
}
