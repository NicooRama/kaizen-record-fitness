/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {IconButton, Text, ThemeColorIndex} from "@consus/react-ui-v2";
import {getIn, useFormikContext} from "formik";
import {NextSetButtons} from "./NextSetButtons";

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  flex-wrap: wrap;
`

interface Props {
    name: string;
}

export const NextTimeForm = ({name}: Props) => {
    const {values, setFieldValue} = useFormikContext();
    const actualValue = getIn(values, name);

    const setNextTime = (value: string) => {

        setFieldValue(name, actualValue !== value ? value : null);
    }

    return(<Container>
        <Text size={'sm'}>
            La siguiente vez que hagas este ejercicio
        </Text>
        {
            NextSetButtons.map((config) => (
                <IconButton icon={config.icon} circle color={config.color as ThemeColorIndex}
                            variant={'secondary'}
                            onClick={() => setNextTime(config.value)}
                            active={actualValue === config.value}>{config.text}</IconButton>
            ))
        }
        <Text size={'sm'}>
            el peso
        </Text>
    </Container>)
};
