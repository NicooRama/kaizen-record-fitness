/** @jsxImportSource @emotion/react */
import {Button, ModalHeader, Text} from '@consus/react-ui-v2';
import Modal from 'react-modal';
import styled from '@emotion/styled';
import {useStatics} from "../../statics/static.hooks";
import {ExerciseFilters} from "./ExerciseFilters";

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  
  & > button {
    width: fit-content;
    margin-left: auto;
  }
`


export const ExerciseFiltersModal = ({isOpen, onClose}: Props) => {
    const {
        modalities,
        groups,
        actions,
        equipments,
        muscles,
        secondaryMuscles,
        loadingStatics
    } = useStatics();


    return (<Modal isOpen={isOpen}
                   onRequestClose={onClose}
                   style={{
                       content: {
                           maxWidth: '80vw',
                           width: '100%',
                           overflowX: 'hidden',
                       }
                   }}
    >
        <ModalContainer>
            <ModalHeader onClose={onClose}>
                <Text weight={'semiBold'} size={'md'}>Filtrar ejercicios</Text>
            </ModalHeader>
            <ExerciseFilters groups={groups}
                             actions={actions}
                             equipments={equipments}
                             modalities={modalities}
                             muscles={muscles}
                             secondaryMuscles={secondaryMuscles}
            />
            <Button onClick={onClose}>Cerrar</Button>
        </ModalContainer>
    </Modal>)
};
