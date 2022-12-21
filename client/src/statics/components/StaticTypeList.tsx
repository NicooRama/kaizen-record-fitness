/** @jsxImportSource @emotion/react */
import { EntityListCard, Text } from "@consus/react-ui-v2";
import {EntityCardsList} from "../../shared/components/apiList.layout";
import {StaticType} from "../staticType.interface";
import {EmptyMessage} from "../../shared/components/EmptyMessage";

interface Props {
    staticTypes: StaticType[];
    selectedStaticType: StaticType | null;
    onStaticTypeClick: (staticType: StaticType) => void;
    onRemoveStaticTypeClick?: (staticType: StaticType) => void;
}

export const StaticTypeList = ({
                                   staticTypes = [],
                                   selectedStaticType,
                                   onStaticTypeClick,
                                   onRemoveStaticTypeClick,
                               }: Props) => {
    return (<EntityCardsList items={staticTypes}
                             paginated={true}
                             paginationProps={{
                                 hideOnSinglePage: true,
                                 pageSize: 7,
                             }}
                             render={((staticType: StaticType, active: boolean) => (
                                 <EntityListCard key={staticType.name}
                                                 active={staticType._id === selectedStaticType?._id}
                                                 confirmationRemoveMessage={'¿Estas seguro que querés eliminar el tipo de estático?'}
                                                 onClickRemove={() => !!onRemoveStaticTypeClick && onRemoveStaticTypeClick(staticType)}
                                 >
                                     <Text size={'sm'} weight={'semiBold'}>{staticType.name}</Text>
                                     <Text size={'xs'} color={'fade'}>{staticType.accessor}</Text>
                                 </EntityListCard>
                             )) as any}
                             emptyMessage={<EmptyMessage message={'Los tipos de estáticos que vayas creando se mostraran aquí'} />}
                             onClick={onStaticTypeClick}
    >
    </EntityCardsList>)
};
