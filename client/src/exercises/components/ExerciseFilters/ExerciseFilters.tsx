
import {Button, CheckOptionsSelector, Collapse, RadioButtonGroup} from '@consus/react-ui';
import styled from 'styled-components';
import {Static} from '../../../statics/static.interfaces';
import {
    useSelectedAction,
    useSelectedGroup,
    useSelectedModality,
    useSelectedMuscles,
    useSelectedRequiredEquipments,
    useSelectedSecondaryMuscles
} from "../../exercise.hooks";
import {byName, toName} from "../../../statics/static.utils";
import {useHistory} from "react-router-dom";
import {useQueryParams} from "../../../core/router.hooks";
import {queryParamsObjectToString} from "../../../core/router.utils";
import {scrollToTop} from '../../../shared/lib/@consus/react-ui';
import {ExerciseFilterName} from "./ExerciseFilterName";
import { ExerciseFiltersContainer } from './ExerciseFiltersContainer';
import { FiltersCollapse } from './FiltersCollapse';
import { FiltersContainer } from './FiltersContainer';
import { CleanButton } from './CleanButton';

const StyledCheckOptionsSelector = styled(CheckOptionsSelector)`
    flex-wrap: wrap;
`

interface Props {
    modalities: Static[];
    groups: Static[];
    muscles: Static[];
    secondaryMuscles: Static[];
    actions: Static[];
    equipments: Static[];
    initialOpenGroups?: boolean;
}

export const ExerciseFilters = ({
                                    modalities,
                                    groups,
                                    actions,
                                    equipments,
                                    muscles,
                                    secondaryMuscles,
                                    initialOpenGroups = false,
                                }: Props) => {
    const selectedModality = useSelectedModality() as string;
    const selectedAction = useSelectedAction() as string;
    const selectedGroup = useSelectedGroup() as string;
    const selectedRequiredEquipments = useSelectedRequiredEquipments(equipments);
    const selectedMuscles = useSelectedMuscles(muscles);
    const selectedSecondaryMuscles = useSelectedSecondaryMuscles(secondaryMuscles);
    const queryParams = useQueryParams();
    const history = useHistory();

    const onRadioChange = (key: string) => {
        return (staticc: Static) => {
            const updatedQueryParams = {...queryParams};
            if (updatedQueryParams[key] !== staticc.name) {
                updatedQueryParams[key] = staticc.name;
            } else {
                delete updatedQueryParams[key];
            }
            history.push({
                search: queryParamsObjectToString(updatedQueryParams)
            });
            scrollToTop();
        }
    }

    //TODO: cambiar logica de separador por filter type
    const onCheckChange = (key: string, separator = ',') => {
        return (selecteds: Static[]) => {
            const updatedQueryParams = {...queryParams};
            delete updatedQueryParams[key];

            if (selecteds.length > 0) {
                updatedQueryParams[key] = selecteds.map(toName).join(separator);
            }
            history.push({
                search: queryParamsObjectToString(updatedQueryParams)
            });
            scrollToTop();
        }
    }

    const clearFilterGroup = (key: string) => {
        const updatedQueryParams = {...queryParams};
        delete updatedQueryParams[key];
        history.push({
            search: queryParamsObjectToString(updatedQueryParams)
        })
    };

    const checkOptionComparator = (option: any) => ((selected: any) => selected.name === option.name);

    return (<ExerciseFiltersContainer>
        <ExerciseFilterName />
        <>
            <FiltersCollapse title={'Modalidad'} initialOpen={initialOpenGroups}>
                <FiltersContainer>
                    <RadioButtonGroup options={modalities}
                                      render={"name"}
                                      comparator={byName(selectedModality)}
                                      onCheck={onRadioChange('modality')}
                    />
                </FiltersContainer>
            </FiltersCollapse>
            <FiltersCollapse title={'Grupo'} initialOpen={initialOpenGroups}>
                <FiltersContainer>
                    <RadioButtonGroup options={groups}
                                      render={"name"}
                                      comparator={byName(selectedGroup)}
                                      onCheck={onRadioChange('group')}/>
                </FiltersContainer>
            </FiltersCollapse>
            <FiltersCollapse title={'Músculos'} initialOpen={true}>
                <FiltersContainer>
                    <StyledCheckOptionsSelector options={muscles}
                                          selecteds={selectedMuscles}
                                          render={"name"}
                                          comparator={checkOptionComparator}
                                          onChange={onCheckChange('muscles', '|')}/>
                    <CleanButton onClick={() => clearFilterGroup('muscles')}>Limpiar</CleanButton>
                </FiltersContainer>
            </FiltersCollapse>
            <FiltersCollapse title={'Músculos secundarios'} initialOpen={initialOpenGroups}>
                <FiltersContainer>
                    <StyledCheckOptionsSelector options={secondaryMuscles}
                                          selecteds={selectedSecondaryMuscles}
                                          render={"name"}
                                          comparator={checkOptionComparator}
                                          onChange={onCheckChange('secondaryMuscles', '|')}/>
                    <CleanButton onClick={() => clearFilterGroup('secondaryMuscles')}>Limpiar</CleanButton>
                </FiltersContainer>
            </FiltersCollapse>
            <FiltersCollapse title={'Acción'} initialOpen={initialOpenGroups}>
                <FiltersContainer>
                    <RadioButtonGroup options={actions}
                                      render={"name"}
                                      comparator={byName(selectedAction)}
                                      onCheck={onRadioChange('action')}/>
                </FiltersContainer>
            </FiltersCollapse>
            <FiltersCollapse title={'Equipamiento'} initialOpen={initialOpenGroups}>
                <FiltersContainer>
                    <StyledCheckOptionsSelector options={equipments}
                                          selecteds={selectedRequiredEquipments}
                                          render={"name"}
                                          comparator={checkOptionComparator}
                                          onChange={onCheckChange('requiredEquipments', '|')}/>
                    <CleanButton onClick={() => clearFilterGroup('requiredEquipments')}>Limpiar</CleanButton>
                </FiltersContainer>
            </FiltersCollapse>
        </>
    </ExerciseFiltersContainer>)
};
