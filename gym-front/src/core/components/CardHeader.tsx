/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import { ModalityIcon } from '../../exercises/components/ModalityIcon';
import { Static } from '../../statics/static.interfaces';
import {Text} from '@consus/react-ui-v2';

const Container = styled.div`
  display: flex;
  align-items: start;
  flex-direction: row;
  gap: ${({theme}: any) => theme.spacing.xs}px;

  & > p {
    cursor: pointer;
  }
`

const IconsContainer = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-items: start;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`


interface Props {
    entity: {_id?: string; name: string, modalities: Static[]},
    onClick: (event: any, entity: any) => void;
}

export const CardHeader = ({
    entity,
    onClick,
                           }: Props) => {
    return (<Container>
        <Text size={'sm'} weight={'semiBold'} onMouseDown={(event: any) => onClick(event, entity)}>{entity.name}</Text>
        <IconsContainer>
            {
                entity.modalities?.map((modality) => <ModalityIcon key={modality.name} name={modality.name} />)
            }
        </IconsContainer>
    </Container>)
};
