import {useState} from "react";
import styled, {css} from "styled-components";
import {Controller, Control} from "react-hook-form";
import {FlexContainer, Text} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faComment} from "@fortawesome/free-solid-svg-icons";
import {NextSet} from "../../training.interface";
import {NextSessionButtons} from "../NextSessionButtons/NextSessionButtons";

const ObservationButton = styled.button<{ active?: boolean }>`
    background: none;
    border: none;
    cursor: pointer;
    padding: ${({theme}: any) => theme.spacing.xxs}px;
    color: ${({theme}: any) => theme.colors.typographic.fade};
    font-size: ${({theme}: any) => theme.font.size.sm}px;
    transition: color 0.15s ease;

    ${({theme, active}: any) => active && css`
        color: ${theme.colors.primary.normal};
    `}

    &:hover {
        color: ${({theme}: any) => theme.colors.primary.normal};
    }
`;

const ObservationTextarea = styled.textarea`
    width: 100%;
    padding: ${({theme}: any) => theme.spacing.xs}px;
    border-radius: ${({theme}: any) => theme.inputs.borderRadius}px;
    border: ${({theme}: any) => theme.border};
    background-color: white;
    color: ${({theme}: any) => theme.colors.typographic.solid};
    font-size: ${({theme}: any) => theme.font.size.xs}px;
    box-sizing: border-box;
    outline: none;
    resize: vertical;
    min-height: 60px;
    font-family: inherit;
    transition: border-color 0.2s ease;

    &:focus {
        border-color: ${({theme}: any) => theme.colors.primary.normal};
    }

    &::placeholder {
        color: ${({theme}: any) => theme.colors.typographic.fade};
    }
`;

export interface NextSessionFormProps {
    nextSet: NextSet;
    onNextSetChange: (value: NextSet) => void;
    showObservation: boolean;
    onToggleObservation: () => void;
    control: Control<any>;
}

export const NextSessionForm = ({nextSet, onNextSetChange, showObservation, onToggleObservation, control}: NextSessionFormProps) => {
    return (
        <>
            <FlexContainer align={'center'} justify={'space-between'}>
                <FlexContainer align={'center'}>
                    <Text size={'xs'} color={'fade'}>
                        The next sesion:
                    </Text>
                    <NextSessionButtons value={nextSet} onChange={onNextSetChange}/>
                </FlexContainer>
                <ObservationButton
                    type="button"
                    active={showObservation}
                    onClick={onToggleObservation}
                >
                    <FontAwesomeIcon icon={faComment}/>
                </ObservationButton>
            </FlexContainer>

            {showObservation && (
                <Controller
                    control={control}
                    name="observation"
                    render={({field}) => (
                        <ObservationTextarea
                            {...field}
                            placeholder="Add observation..."
                        />
                    )}
                />
            )}
        </>
    );
};
