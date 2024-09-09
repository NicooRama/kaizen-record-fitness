import {faRetweet} from "@fortawesome/free-solid-svg-icons";
import {FlexContainer, IconButton, mobileMediaQuery, Tag, Text} from "@consus/react-ui";
import styled from "styled-components";
import {useFormikContext} from "formik";
import {FormInput} from "@consus/react-forms";
import {PerformedSet} from "../../../../training.interface";
import React from "react";

const PerformedSetContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${({theme}: any) => theme.spacing.xs}px;
    padding: ${({theme}: any) => theme.spacing.xs}px;
    margin-top: ${({theme}: any) => theme.spacing.md}px;
    border: ${({theme}: any) => theme.border};
    position: relative;
`

const PerformedSetContent = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${({theme}: any) => theme.spacing.xxs}px;
    position: relative;
`

const SetNumber = styled(Text)`
    position: absolute;
    background-color: white;
    padding: 2px ${({theme}: any) => theme.spacing.xs}px;
    border: ${({theme}: any) => theme.border};
    border-radius: 25px;
    top: -${({theme}: any) => theme.spacing.md}px;
    left: calc(50% - ${({theme}: any) => theme.spacing.sm}px - 1px);
`

const FormInputSetContainer = styled.div`
    position: relative;
`

const RepeatButton = styled(IconButton)`
    position: absolute;
    top: -${({theme}: any) => theme.spacing.md - 2}px;
    left: calc(50% - ${({theme}: any) => theme.spacing.sm}px);

    &.mini {
        padding: 2px;
    }

    &.circle {
        position: absolute;
    }

    ${mobileMediaQuery} {
        &.mini {
            padding: 4px;
        }
    }
`

const FormInputSet = styled(FormInput)`
    width: 75px;

    ${mobileMediaQuery} {
        width: 125px;
    }

    input {
        text-align: center;
        
        ${mobileMediaQuery} {
            font-size: ${({theme}: any) => theme.font.size.md}px;
        }
    }
`

const ShortcutsContainer = styled(FlexContainer).attrs({gap: 'xs', wrap: 'wrap'})`
    justify-content: center;
`

interface PerformedSetFormProps {
    performedSet: PerformedSet,
    valueName: string;
    weightName: string;
    prevExercisePerformedSet?: PerformedSet;
    number: number;
}

interface PerformedSetShortcut {
    value: number | string;
    weight?: number;
}

const buildShortcuts = (performedSet: PerformedSet, prevPerformedSet?: PerformedSet): PerformedSetShortcut[] => {
    const defaultShortcut = {value: performedSet.quantity}
    if (!prevPerformedSet) return [defaultShortcut];


    if(performedSet.type === 'quantity'){
        const {weight, value} = prevPerformedSet;
        let quantity: number;
        try {
            quantity = Number(performedSet.quantity);
        }catch (e) {
            console.error('error parsing quantity')
            return [];
        }

        return [
            {value: quantity.toString(), weight},
            {value: (quantity - 1).toString(), weight},
            {value: (quantity - 2).toString(), weight},
        ];
    }

    return [];
}

const displayShortcut = (shortcut: PerformedSetShortcut) => {
    if(!shortcut.weight) {
        return shortcut.value;
    }
    return `${shortcut.value} de ${shortcut.weight}`;
}

export const PerformedSetForm = ({
                                     performedSet,
                                     valueName,
                                     weightName,
                                     prevExercisePerformedSet,
                                     number,
                                 }: PerformedSetFormProps) => {
    const {setFieldValue} = useFormikContext();
    const shortcuts = buildShortcuts(performedSet, prevExercisePerformedSet);
    const handleShortcutClick = (shortcut: PerformedSetShortcut) => {
        console.log('entree')
        setFieldValue(valueName, shortcut.value);
        if(shortcut.weight){
            setFieldValue(weightName, shortcut.weight);
        }
    }

    return (
        <PerformedSetContainer>
            <SetNumber size={'xs'}>{number}</SetNumber>
            <PerformedSetContent>
                <FormInputSetContainer>
                    <RepeatButton mini
                                  icon={faRetweet}
                                  onClick={() => {
                                      if (prevExercisePerformedSet?.value) {
                                          setFieldValue(valueName, prevExercisePerformedSet?.value)
                                      }
                                  }}
                    />
                    <FormInputSet
                        name={valueName}
                        placeholder={prevExercisePerformedSet?.value}
                        fast/>
                </FormInputSetContainer>
                <Text size={'xs'}>de</Text>
                <FormInputSetContainer>
                    <RepeatButton mini
                                  icon={faRetweet}
                                  onClick={() => {
                                      if (prevExercisePerformedSet?.weight) {
                                          setFieldValue(weightName, prevExercisePerformedSet?.weight)
                                      }
                                  }}
                    />
                    <FormInputSet
                        name={weightName}
                        placeholder={prevExercisePerformedSet?.weight}
                        min={0}
                        type={'number'}
                        fast/>
                </FormInputSetContainer>
            </PerformedSetContent>
            <ShortcutsContainer>
                {shortcuts.map(((s,i) => <Tag key={`shortcut-${i}`} onClick={() => handleShortcutClick(s)}>{displayShortcut(s)}</Tag>))}
            </ShortcutsContainer>
        </PerformedSetContainer>
    )
}
