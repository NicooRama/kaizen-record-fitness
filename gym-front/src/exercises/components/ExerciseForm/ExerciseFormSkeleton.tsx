import styled from "@emotion/styled";
import {Divider} from "@consus/react-ui-v2";
import {
    FormCheckGroupSkeleton,
    FormInputSkeleton,
    FormRadioGroupSkeleton,
    FormRichInputSkeleton
} from '@consus/react-forms-v2';
import {NavigationPanelSkeleton} from "../../../shared/lib/@consus/react-ui-v2/NavigationPanel/NavigationPanelSkeleton";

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
        <FormCheckGroupSkeleton quantity={14}/>
        <FormRichInputSkeleton/>
        <Divider/>
        <NavigationPanelSkeleton/>
    </Container>
)
