/** @jsxImportSource @emotion/react */

import {Card, ConfirmationPopoverButton, SubstractButton, Text} from "@consus/react-ui-v2";
import styled from "@emotion/styled";
import {Grid} from "../../shared/lib/layout";
import {StaticType} from "../staticType.interface";
import {StaticValueForm} from "./StaticValueForm";
import {Static} from "../static.interfaces";

interface Props {
    staticType: StaticType,
    onNewStaticValue: (values: any) => Promise<void>;
    onRemoveStaticValue: (staticc: Static) => Promise<void>;
}

const Header = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  flex-direction: row;
  align-items: baseline;
`

//TOOD: pasar a libreria
const StyledSubstractButton = styled(SubstractButton)`
  &.circle.mini {
    padding: 3px 3.75px;
  }
`

const Container = Grid({gap: 'sm'});
const ValuesContainer = Grid({gap: 'xs'});
const Values = styled(Grid({gap: 'xs'}))`
  max-height: 536px;
  overflow-y: auto;
`;

const StaticValueContainer = Grid({
    columns: '1fr auto',
    gap: 'xs',
    items: 'center'
});

export const StaticTypeDetails = ({
                                      staticType,
                                      onNewStaticValue,
                                      onRemoveStaticValue,
                                  }: Props) => {
    const handleStaticValueSubmit = async ({name}: any) => {
        await onNewStaticValue({name, type: {...staticType, values: undefined}});
    }

    return (<Card>
        <Container>
            <Header>
                <Text size={'md'} weight={'semiBold'}>{staticType.name}</Text>
                <Text size={'sm'} color={'fade'}>({staticType.accessor})</Text>
            </Header>
            {staticType.description && <Text size={'sm'}>{staticType.description}</Text>}
            <ValuesContainer>
                <Text size={'sm'} weight={'semiBold'}>Valores</Text>
                <Values>
                    {
                        staticType.values?.map((value: Static) => <StaticValueContainer>
                            <Text size={'sm'}>{value.name}</Text>
                            <ConfirmationPopoverButton message={'¿Estas seguro que queres eliminar este valor?'}
                                                       positions={['left', 'bottom', 'top', 'right']}
                                                       onAccept={() => onRemoveStaticValue(value)}>
                                {
                                    ({onClick}) => <StyledSubstractButton circle mini onClick={onClick}/>
                                }
                            </ConfirmationPopoverButton>
                        </StaticValueContainer>)
                    }
                </Values>
                <StaticValueForm onSubmit={handleStaticValueSubmit}/>
            </ValuesContainer>
        </Container>
    </Card>)
};
