import styled from "styled-components";
import {Divider} from "@consus/react-ui";
import {
    FormCheckGroupSkeleton,
    FormInputSkeleton,
    FormRadioGroupSkeleton,
    FormRichInputSkeleton
} from '@consus/react-forms';
import {NavigationPanelSkeleton} from "../../../shared/lib/@consus/react-ui/NavigationPanel/NavigationPanelSkeleton";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({theme}: any) => theme.spacing.md}px;
`

export const ExerciseFormSkeleton = () => (
    <Container>
        <FormInputSkeleton/>
        <FormRadioGroupSkeleton quantity={10}/>
        <FormRadioGroupSkeleton quantity={10}/>
        <FormInputSkeleton/>
        <FormRichInputSkeleton/>
        <Divider/>
        <NavigationPanelSkeleton/>
    </Container>
)
