/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import { Step } from './Step';

const Container = styled.div`
  display: flex;
`

interface Props {
    steps: string[];
    activeStep: number;
}

const calculateAlignment = (index: number, totalSteps: number) => {
    if (index === 0) return 'start';
    if (index === totalSteps - 1) return 'end';
    return 'center';
}

export const Stepper = ({
    steps,
    activeStep
                        }: Props) => {
    return (<Container>
        {
            steps.map((step, index) => <Step title={step}
                                             alignment={calculateAlignment(index, steps.length)}
                                             key={step}
                                             number={index + 1} />)
        }
    </Container>)
};
