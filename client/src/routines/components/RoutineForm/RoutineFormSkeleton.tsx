
import styled from 'styled-components';
import {FormInputSkeleton, FormRadioGroupSkeleton, FormRichInputSkeleton} from "@consus/react-forms";
import {Divider} from "@consus/react-ui";
import {NavigationPanelSkeleton} from "../../../shared/lib/@consus/react-ui/NavigationPanel/NavigationPanelSkeleton";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({theme}: any) => theme.spacing.md}px;
`

export const RoutineFormSkeleton = () => {
    return (<Container>
        <FormInputSkeleton/>
        <FormInputSkeleton/>
        <FormRadioGroupSkeleton quantity={2}/>
        <FormRichInputSkeleton/>
        <Divider/>
        <NavigationPanelSkeleton/>
    </Container>)
};
