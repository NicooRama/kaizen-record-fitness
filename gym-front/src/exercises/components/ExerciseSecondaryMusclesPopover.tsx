/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Popover} from "@consus/react-ui-v2";
import {SecondaryTag} from "./SecondaryTag";
import {toName} from "../../statics/static.utils";
import {Static} from "../../statics/static.interfaces";

const SecondaryMusclesContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
  max-width: 300px;
`

interface Props {
    isOpen: boolean;
    close: () => void;
    secondaryMuscles: Static[];
    children: any;
}

export const ExerciseSecondaryMusclesPopover = ({
                                                    isOpen,
                                                    close,
                                                    secondaryMuscles,
                                                    children,
                                                }: Props) => {
    return (<Popover isOpen={isOpen} content={
        <SecondaryMusclesContainer>
            {secondaryMuscles.map(secondaryMuscle => <SecondaryTag>{toName(secondaryMuscle)}</SecondaryTag>)}
        </SecondaryMusclesContainer>
    } header={"Músculos secundarios"} onClose={close}>
                        <span>
                            {children}
                        </span>
    </Popover>)
};
