/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Card, fontAwesomeToIcon, Icon, Text} from "@consus/react-ui-v2";
import {faPlus} from "@fortawesome/free-solid-svg-icons";

const Container = styled(Card)`
  display: grid;
  grid-template-rows: 1fr;
  height: fill-available;

  place-items: center;
  place-content: center;
  cursor: pointer;

  p {
    text-align: center;
  }
  
  & > div {
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.xs}px;
    align-items: center;
  }

  &:hover {
    background-color: ${({theme}: any) => theme.colors.gray.normal};
  }
`

interface Props {
    title: string;
    onClick?: () => void;
    className?: string;
}

export const NewItemButtonCard = ({
                                      title,
                                      onClick,
                                      className = '',
                                  }: Props) => {
    return (<Container role={'button'} onClick={!!onClick ? onClick : undefined} className={className}>
        <div>
            <Text size={'md'} color={'fade'}>{title}</Text>
            <Icon icon={fontAwesomeToIcon(faPlus)}/>
        </div>
    </Container>)
};
