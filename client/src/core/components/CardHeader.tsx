
import styled from 'styled-components';
import { ModalityIcon } from '../../exercises/components/ModalityIcon';
import { Static } from '../../statics/static.interfaces';
import { Text, Badge, FlexContainer } from '@consus/react-ui';

const Container = styled.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  gap: ${({ theme }: any) => theme.spacing.xs}px;
  width: 100%;
  justify-content: space-between;
  flex: 1;

  & > p {
    cursor: pointer;
  }
`

const IconsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-items: start;
  flex-direction: column;
  gap: ${({ theme }: any) => theme.spacing.xs}px;
`

const StyledText = styled(Text)`
      -webkit-line-clamp: 2;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
`;

interface Props {
  entity: { _id?: string; name: string, modalities: Static[] },
  onClick: (event: any, entity: any) => void;
}

export const CardHeader = ({
  entity,
  onClick,
}: Props) => {
  return (<Container>
    <StyledText size={'lg'} weight={'semiBold'} onMouseDown={(event: any) => onClick(event, entity)}>{entity.name}</StyledText>
    {/* <IconsContainer>
      {
        entity.modalities?.map((modality) => <Badge variant='custom' textColor='gray.darkest' color='transparent' border='gray.darkest'>
          <FlexContainer gap='xs' align='center'>
            <ModalityIcon key={modality.name} name={modality.name} />
            {modality.name}
          </FlexContainer>
        </Badge>)
      }
    </IconsContainer> */}
  </Container>)
};
