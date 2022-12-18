/** @jsxImportSource @emotion/react */
import {ExerciseFiltersContainer} from "./ExerciseFiltersContainer";
import {SkeletonInput} from "@consus/react-ui-v2";
import { FiltersCollapse } from './FiltersCollapse';
import { FiltersContainer } from './FiltersContainer';
import { SkeletonRadioButtonGroup } from '@consus/react-ui-v2/lib/components/skeletons';
import {CleanButton} from "./CleanButton";

interface Props {
    initialOpenGroups?: boolean
}

export const ExerciseFiltersSkeleton = ({initialOpenGroups = false}: Props) => {
    return (<ExerciseFiltersContainer>
        <SkeletonInput />
        <FiltersCollapse title={'Modalidad'} initialOpen={initialOpenGroups}>
            <FiltersContainer>
                <SkeletonRadioButtonGroup quantity={3} />
            </FiltersContainer>
        </FiltersCollapse>
        <FiltersCollapse title={'Grupo'} initialOpen={initialOpenGroups}>
            <FiltersContainer>
                <SkeletonRadioButtonGroup quantity={10} />
            </FiltersContainer>
        </FiltersCollapse>
        <FiltersCollapse title={'Músculos'} initialOpen={true}>
            <FiltersContainer>
                <SkeletonRadioButtonGroup quantity={10} />
                <CleanButton onClick={() => {}}>Limpiar</CleanButton>
            </FiltersContainer>
        </FiltersCollapse>
        <FiltersCollapse title={'Músculos secundarios'} initialOpen={initialOpenGroups}>
            <FiltersContainer>
                <SkeletonRadioButtonGroup quantity={6} />
                <CleanButton onClick={() => {}}>Limpiar</CleanButton>
            </FiltersContainer>
        </FiltersCollapse>
        <FiltersCollapse title={'Acción'} initialOpen={initialOpenGroups}>
            <FiltersContainer>
                <SkeletonRadioButtonGroup quantity={2} />
            </FiltersContainer>
        </FiltersCollapse>
        <FiltersCollapse title={'Equipamiento'} initialOpen={initialOpenGroups}>
            <FiltersContainer>
                <SkeletonRadioButtonGroup quantity={6} />
                <CleanButton onClick={() => {}}>Limpiar</CleanButton>
            </FiltersContainer>
        </FiltersCollapse>
    </ExerciseFiltersContainer>)
};
