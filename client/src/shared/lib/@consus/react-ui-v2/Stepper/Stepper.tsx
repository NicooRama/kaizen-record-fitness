/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import { Step } from './Step';

const Container = styled.div`
  display: flex;
`

interface Props {
    steps: { title: string, status: 'completed' | 'actual' | 'uncompleted' }[];
    activeStep: number;
    onClick: (step: number) => void;
}

const calculateAlignment = (index: number, totalSteps: number) => {
    if (index === 0) return 'start';
    if (index === totalSteps - 1) return 'end';
    return 'center';
}

const calculateStatus = (index: number, activeStep: number) => {
    if(index < activeStep - 1) {
        return 'completed';
    }
    if(index === activeStep - 1) {
        return 'actual';
    }
    return 'uncompleted';
}

export const Stepper = ({
    steps,
    activeStep,
    onClick
                        }: Props) => {
    return (<Container>
        {
            steps.map((step, index) => {
                const status = calculateStatus(index, activeStep);
                return <Step title={step.title}
                             alignment={calculateAlignment(index, steps.length)}
                             key={step.title}
                             status={calculateStatus(index, activeStep)}
                             number={index + 1}
                             onClick={status === 'completed' ? (() => onClick(index + 1)) : undefined}
                />
            })
        }
    </Container>)
};
