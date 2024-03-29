import {useState} from "react";

interface Step {
    title: string;
    status: 'completed' | 'uncompleted' | 'actual'
}

//TODO: mejorar, permitir navegacion hacia adelante cuando estas en edit mode (Manejarlo con dirty)
export const useSteps = (steps: Step[], initialNumberStep = 1) => {
    const [activeStep, setActiveStep] = useState(initialNumberStep);

    const goNext = () => {
        setActiveStep(activeStep + 1);
    }

    const goBack = () => {
        setActiveStep(activeStep - 1);
    }

    const isFirstStep = activeStep > 1;
    const isLastStep = activeStep === steps.length;
    const stepsCount = steps.length;

    return {
        steps,
        activeStep,
        goNext,
        goBack,
        setActiveStep,
        isFirstStep,
        isLastStep,
        stepsCount,
    }
}
