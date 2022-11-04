/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Text} from '@consus/react-ui-v2';
import {css} from "@emotion/react";

const Container = styled.div<{alignment: string}>`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: ${({alignment}) => alignment};
  position: relative;
`

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

const circleSize = 40;

const NumberCircle = styled(Text)`
  border: 1px solid black;
  border-radius: ${circleSize * 2}px;
  height: ${circleSize}px;
  width: ${circleSize}px;
  display: flex;
  place-items: center;
  place-content: center;
`

const StepDivider = styled.div<{alignment: string}>`
  width: 100%;
  height: 1px;
  border-bottom: 1px solid black;
  position: absolute;
  top: 20px;
    ${({ alignment }) =>
        alignment === 'start' &&
        css`
          margin-left: ${circleSize}px;
          width: calc(100% - ${circleSize}px);
        `}
    ${({ alignment }) =>
        alignment === 'end' &&
        css`
          margin-right: ${circleSize}px;
          width: calc(100% - ${circleSize}px);
        `}
`

const Title = styled(Text)`
    padding-left: ${({theme}: any) => theme.spacing.xs}px;
    padding-right: ${({theme}: any) => theme.spacing.xs}px;
  text-align: center;
`

interface Props {
    title: string;
    number: number;
    alignment: 'start' | 'center' | 'end';
}

export const Step = ({
                         title,
                         number,
                         alignment,
                     }: Props) => {
    return (<Container alignment={alignment}>
        <Content>
            <NumberCircle size={'md'} weight={'semiBold'}>{number}</NumberCircle>
            <Title size={'sm'}>{title}</Title>
        </Content>
        <StepDivider alignment={alignment}/>
    </Container>)
};
