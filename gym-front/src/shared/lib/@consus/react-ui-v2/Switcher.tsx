/** @jsxImportSource @emotion/react */
import {Button} from '@consus/react-ui-v2';
import styled from '@emotion/styled';

const Container = styled.div`
  display: flex;
  width: 100%;

  button {
    width: fill-available;

    &:first-of-type {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }

    &:nth-of-type(2) {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
  }
`

interface Props {
    title: string;
    secondaryTitle: string;
    primary: string;
    secondary: string;
    state?: string;
    onChange: (active: string) => void;
    className?: string;
}

export const Switcher = ({
                             title,
                             secondaryTitle,
                             state,
                             className = '',
                             primary,
                             secondary,
                             onChange
                         }: Props) => {
    const handleTitleClick = () => {
        onChange(primary);
    };

    const handleSecondaryClick = () => {
        onChange(secondary);
    }

    return (<Container className={className}>
        <Button onClick={handleTitleClick} variant={state === primary ? 'primary' : 'secondary'}>{title}</Button>
        <Button onClick={handleSecondaryClick}
                variant={state === secondary ? 'primary' : 'secondary'}>{secondaryTitle}</Button>
    </Container>)
};
