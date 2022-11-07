import {useState} from "react";

interface Step {
    title: string;
    status: 'completed' | 'uncompleted' | 'actual'
}

export const useSteps = (initialSteps: Step[], initialNumberStep = 1) => {
    const [activeStep, setActiveStep] = useState(initialNumberStep);

}
