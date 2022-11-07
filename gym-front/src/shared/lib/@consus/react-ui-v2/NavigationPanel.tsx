import {Button, Divider, LoaderWrapper, mobileMediaQuery, Text} from '@consus/react-ui-v2';
import styled from "@emotion/styled";

/** @jsxImportSource @emotion/react */

const Container = styled.div`
  margin-bottom: ${({theme}: any) => theme.spacing.lg}px;
`

const NavigationButtons = styled.div`
  display: grid;
  grid-template-columns: 200px auto 200px;
  align-items: center;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
    grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  }
`

const NavigationDivider = styled(Divider as any)`
  margin-bottom: ${({theme}: any) => theme.spacing.md}px;
`

const PrevButton = styled(Button as any)`
  width: fit-content;

  ${mobileMediaQuery} {
    width: 100%;
  }
`

const StepsText = styled(Text as any)`
  width: 100%;
  text-align: center;
`

const NextButton = styled(Button as any)`
  width: fit-content;
  justify-self: end;

  ${mobileMediaQuery} {
    width: 100%;
  }
`

const StyledLoaderWrapper = styled(LoaderWrapper as any)`
  width: fit-content;
  margin-left: auto;

  ${mobileMediaQuery} {
    width: 100%;
  }
`

interface Props {
    showPrev?: boolean;
    prevText?: string;
    nextText?: string;
    actualStep: number;
    totalSteps: number;
    isSubmitting: boolean;
    onBack?: () => void;
    onNext?: () => void;
}

export const NavigationPanel = ({
                                    showPrev = true,
                                    prevText = 'Anterior',
                                    nextText = 'Siguiente',
                                    actualStep,
                                    totalSteps,
                                    isSubmitting,
                                    onBack = () => {
                                    },
                                    onNext,
                                }: Props) => {
    return (<Container>
        <NavigationDivider/>
        <NavigationButtons>
            <PrevButton onClick={onBack} disabled={!showPrev}>{prevText}</PrevButton>
            <StepsText size={'xs'}>Paso {actualStep} de {totalSteps}</StepsText>
            <StyledLoaderWrapper loading={isSubmitting} size={32}>
                <NextButton onClick={onNext} type={'submit'}>
                    {nextText}
                </NextButton>
            </StyledLoaderWrapper>
        </NavigationButtons>
    </Container>)
};
