/** @jsxImportSource @emotion/react */
import {Button, CheckOptionsSelector, Collapse, ConsusTheme, RadioButtonGroup, Input} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {Static} from '../../statics/static.interfaces';
import {
    useSearchedName,
    useSelectedAction,
    useSelectedGroup,
    useSelectedModality, useSelectedMuscles,
    useSelectedRequiredEquipments, useSelectedSecondaryMuscles
} from "../exercise.hooks";
import {byName, toName} from "../../statics/static.utils";
import {useHistory} from "react-router-dom";
import {useQueryParams} from "../../core/router.hooks";
import {queryParamsObjectToString} from "../../core/router.utils";
import {useEffect, useState} from "react";
import {useDebounce} from '../../shared/lib/@consus/react-ui-v2';
import {scrollToTop} from '../../shared/lib/@consus/react-ui-v2';

const Container = styled.div`
  display: grid;
  grid-template-rows: min-content;
  grid-gap: ${({theme}: any) => theme.spacing.md}px;
  height: fit-content;
`

const ClearButton = styled(Button)`
  width: fit-content;
`
ClearButton.defaultProps = {
    variant: 'secondary',
}

const FiltersCollapse = ({title, children, initialOpen = false}: any) => (
    <Collapse title={title} titleProps={{size: 'xs', weight: 'semiBold'} as any} initialOpen={initialOpen}>
        {children}
    </Collapse>
)

const FiltersContainer = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.xs}px;
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.xs}px;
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
    const initialName = useSearchedName() as string;
    const [name, setName] = useState(initialName as string);
    const [debounceName, setDebounceName] = useDebounce<string>(name, 300)

    useEffect(() => {
        if (!initialName) {
            setName(initialName);
        }
    }, [initialName])

    useEffect(() => {
        const key = 'name'
        const updatedQueryParams = {...queryParams};
        if (updatedQueryParams[key] !== debounceName &&
            debounceName === name && debounceName) {
            updatedQueryParams[key] = `contains:${debounceName}`;
        } else {
            delete updatedQueryParams[key];
        }
        history.push({
            search: queryParamsObjectToString(updatedQueryParams)
        });
        scrollToTop();
    }, [debounceName])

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

    return (<Container>
        <Input value={name} onTextChange={setName} placeholder={'Nombre...'}/>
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
                <CheckOptionsSelector options={muscles}
                                      selecteds={selectedMuscles}
                                      render={"name"}
                                      comparator={checkOptionComparator}
                                      onChange={onCheckChange('muscles', '|')}/>
                <ClearButton onClick={() => clearFilterGroup('muscles')}>Limpiar</ClearButton>
            </FiltersContainer>
        </FiltersCollapse>
        <FiltersCollapse title={'Músculos secundarios'} initialOpen={initialOpenGroups}>
            <FiltersContainer>
                <CheckOptionsSelector options={secondaryMuscles}
                                      selecteds={selectedSecondaryMuscles}
                                      render={"name"}
                                      comparator={checkOptionComparator}
                                      onChange={onCheckChange('secondaryMuscles', '|')}/>
                <ClearButton onClick={() => clearFilterGroup('secondaryMuscles')}>Limpiar</ClearButton>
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
                <CheckOptionsSelector options={equipments}
                                      selecteds={selectedRequiredEquipments}
                                      render={"name"}
                                      comparator={checkOptionComparator}
                                      onChange={onCheckChange('requiredEquipments', '|')}/>
                <ClearButton onClick={() => clearFilterGroup('requiredEquipments')}>Limpiar</ClearButton>
            </FiltersContainer>
        </FiltersCollapse>
    </Container>)
};
