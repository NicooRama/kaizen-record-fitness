/** @jsxImportSource @emotion/react */
import {useToggle} from "@consus/react-ui-v2";
import {Static} from "../../statics/static.interfaces";
import {ExerciseSecondaryMusclesPopover} from "./ExerciseSecondaryMusclesPopover";
import {SecondaryTag} from "./SecondaryTag";

interface Props {
    secondaryMuscles: Static[];
}

export const ExerciseSecondaryMusclesButton = ({secondaryMuscles}: Props) => {
    const [isPopoverOpen, {toggle: togglePopover, turnOff: closePopover}]: any = useToggle(false);

    return (                 <ExerciseSecondaryMusclesPopover
        secondaryMuscles={secondaryMuscles}
        isOpen={isPopoverOpen}
        close={closePopover}
    >
        <SecondaryTag onClick={togglePopover}>
            <span>+{secondaryMuscles.length}</span>
        </SecondaryTag>
    </ExerciseSecondaryMusclesPopover>)
};
