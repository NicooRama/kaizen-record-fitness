/** @jsxImportSource @emotion/react */
import {ModalHeader, Text} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import Modal from 'react-modal';

const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.sm}px;
`

const ModalContent = styled.div`
  overflow-x: auto;
  align-self: center;
`

interface Props {
    title: string;
    open: boolean;
    onClose: () => void;
    children: any;
}

export const ZoomModal = ({
                              title,
                              open,
                              onClose,
                              children,
                          }: Props) => {

    return (<Modal
        isOpen={open}
        onRequestClose={onClose}
        style={{
            content: {
                maxWidth: '80vw',
                width: 'fit-content',
                overflowX: 'hidden'
            }
        }}
    >
        <ModalContainer>
            <ModalHeader onClose={onClose}>
                <Text weight={'semiBold'} size={'md'}>{title}</Text>
            </ModalHeader>
            <ModalContent>
                {children}
            </ModalContent>
        </ModalContainer>
    </Modal>)
};
