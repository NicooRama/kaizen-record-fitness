

import {Card, Container, PlusButton, SkeletonLoader, FlexContainer, GridContainer, mobileMediaQuery} from "@consus/react-ui";
import {ApiPageContainer, EntityDetails, NewLink} from "../shared/components/apiList.layout";
import {StaticTypeList} from "./components/StaticTypeList";
import {
    useRemoveStaticType,
    useRemoveStaticValue,
    useSaveStaticType,
    useSaveStaticValue,
    useSelectedStaticType,
    useStaticTypes
} from "./static.hooks";
import {StaticType} from "./staticType.interface";
import {StaticTypeForm} from "./components/StaticTypeForm";
import {useParams} from "react-router-dom";
import {history} from "../shared/history";
import {StaticTypeDetails} from "./components/StaticTypeDetails";
import {Static} from "./static.interfaces";
import {StaticTypeListSkeleton} from "./components/StaticTypeListSkeleton";
import {StaticTypeCardDetailsSkeleton} from "./components/StaticTypeCardDetailsSkeleton";
import styled from "styled-components";
import {useGridData} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/useGridData";
import {GridEmptyStateConnected} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/GridEmptyStateConnected";
import {GridHeader} from "../shared/lib/@consus/react-ui/GridData/GridHeader/GridHeader";
import {
    faClock,
    faSortAlphaDown,
    faSortAlphaUp
} from "@fortawesome/free-solid-svg-icons";
import {PageTitle} from "../shared/lib/@consus/react-ui/GridData/PageTitle/PageTitle";
import {FilterName} from "../shared/lib/@consus/react-ui/filters/FilterName";

const StaticFormCardContainer = styled(Card)`
    width: fill-available;
`

const StyledApiPageContainer = styled(ApiPageContainer)`
    grid-template-columns: 1fr 2fr;

    ${mobileMediaQuery} {
        grid-template-columns: 1fr;
    }
`

const sortOptions = [
    {value: '-updatedAt', label: 'Última actualización (reciente primero)', icon: faClock},
    {value: 'updatedAt', label: 'Última actualización (antiguo primero)', icon: faClock},
    {value: 'name', label: 'Nombre (A-Z)', icon: faSortAlphaDown},
    {value: '-name', label: 'Nombre (Z-A)', icon: faSortAlphaUp},
];

interface Props {
    formView: boolean;
}

export const StaticPage = ({formView = false}: Props) => {
    const params = useParams<{ id: string }>();
    const [staticTypes, loading] = useStaticTypes();
    const {isEmpty} = useGridData({
        items: staticTypes,
        loading
    })
    const [selectedStaticType, loadingStaticType]: any = useSelectedStaticType(params.id);
    const [saveStaticType, saving] = useSaveStaticType();
    const [saveStaticValue] = useSaveStaticValue();
    const [removeStaticValue] = useRemoveStaticValue();
    const [removeStaticType] = useRemoveStaticType();

    const selectStaticType = (staticType: StaticType) => {
        history.push(`/estaticos/${staticType._id}`)
    };

    const handleRemoveStaticType = async (staticType: StaticType) => {
        await removeStaticType(staticType._id as string);
    };

    const handleRemoveStaticValue = async (staticc: Static) => {
        await removeStaticValue(staticc);
    };

    const handleSaveStaticType = async (staticType: StaticType) => {
        await saveStaticType(staticType);
    }

    const handleSaveStaticValue = async (staticValue: Static) => {
        await saveStaticValue(staticValue)
    }

    return (<Container>
        <GridContainer gap='lg'>
            <PageTitle>Estáticos</PageTitle>
            <FlexContainer gap='md' direction='column'>
                <FilterName/>
                <GridHeader itemsCount={staticTypes.length} itemsText={'estáticos'}
                            sortOptions={sortOptions}
                            defaultSortOption={'name'}
                />
                {
                    isEmpty ? <GridEmptyStateConnected
                            title={'No se ha encontrado ningún estático para los filtros seleccionados.'}/> :
                        <StyledApiPageContainer>
                            <SkeletonLoader loading={loading} skeleton={<StaticTypeListSkeleton/>}>
                                <StaticTypeList staticTypes={staticTypes}
                                                onStaticTypeClick={selectStaticType}
                                                selectedStaticType={selectedStaticType}
                                                onRemoveStaticTypeClick={handleRemoveStaticType}
                                />
                            </SkeletonLoader>
                            <SkeletonLoader loading={loadingStaticType} skeleton={<StaticTypeCardDetailsSkeleton/>}>
                                <div>
                                    {
                                        formView ? <StaticFormCardContainer>
                                                <StaticTypeForm onSubmit={handleSaveStaticType} saving={saving}/>
                                            </StaticFormCardContainer>:
                                            selectedStaticType && <EntityDetails>
                                                <StaticTypeDetails staticType={selectedStaticType}
                                                                   onNewStaticValue={handleSaveStaticValue}
                                                                   onRemoveStaticValue={handleRemoveStaticValue}
                                                />
                                            </EntityDetails>
                                    }
                                </div>
                            </SkeletonLoader>
                            <NewLink to={'/estaticos/nuevo'}>
                                <PlusButton onClick={() => {
                                }}>Nuevo tipo de estático</PlusButton>
                            </NewLink>
                        </StyledApiPageContainer>
                }
            </FlexContainer>
        </GridContainer>
    </Container>)
};
