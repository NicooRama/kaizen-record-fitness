/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {FormInputSkeleton, FormRadioGroupSkeleton, FormRichInputSkeleton} from "@consus/react-forms-v2";
import {Divider} from "@consus/react-ui-v2";
import {NavigationPanelSkeleton} from "../../../shared/lib/@consus/react-ui-v2/NavigationPanel/NavigationPanelSkeleton";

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
