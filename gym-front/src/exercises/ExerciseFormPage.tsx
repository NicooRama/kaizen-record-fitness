/** @jsxImportSource @emotion/react */
import { Container } from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {ExerciseForm} from "./components/ExerciseForm";

interface Props {
}

export const ExerciseFormPage = ({}: Props) => {
    return (<Container>
        <ExerciseForm />
    </Container>)
};
