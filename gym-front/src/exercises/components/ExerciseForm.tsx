/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import { Stepper } from '../../shared/lib/@consus/react-ui-v2/Stepper/Stepper';
import {useState} from "react";

const Container = styled.div`

`

interface Props {
}

export const ExerciseForm = ({}: Props) => {
    const [activeStep, setActiveStep] = useState(0);

    const steps = [
        'Datos básicos',
        'Imagenes y videos',
        'Instrucciones',
    ]

    return (<Container>
        <Stepper steps={steps} activeStep={activeStep} />
    </Container>)
};
