import {FieldArray, getIn} from "formik";
import {FormArrayRow} from "@consus/react-forms";
import {faTrashAlt} from "@fortawesome/free-regular-svg-icons";
import {IconButton, PlusButton, Text} from "@consus/react-ui";
import {faPlus} from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import {SimpleList} from "../../../../../shared/lib/@consus/react-ui/SimpleList";

interface Props {
    name: string;
    previousObservations: string[];
}

const StyledPlusButton = styled(PlusButton)`
`;

const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.xs}px;
`

export const ExerciseObservationsForm = ({name, previousObservations = []}: Props) => {
    return <Container>
        <Text size={'xs'} weight={'semiBold'}>Observaciones</Text>
        {previousObservations.length > 0 && <SimpleList items={previousObservations} type={'unordered'}/>}
        <FieldArray name={name} render={
            ({move, swap, push, insert, unshift, pop, remove, form}) => {
                const values = getIn(form.values, name);

                const addButton = (index: number) => (props) => <IconButton
                    color="success.dark"
                    icon={faPlus}
                    onClick={() => insert(index + 1, '')}
                    variant="secondary"
                    {...props}
                />

                const removeButton = (index: number) => (props) => <IconButton
                    color="error.normal"
                    icon={faTrashAlt}
                    onClick={() => remove(index)}
                    variant="secondary"
                    {...props}
                />

                return <div className={''}>
                    <div>
                        {
                            values && values.map((value: any, index: number) => (
                                <FormArrayRow
                                    value={value}
                                    index={index}
                                    placeholder={`Observación`}
                                    name={`${name}.${index}`}
                                    AddButton={addButton(index)}
                                    RemoveButton={removeButton(index)}
                                />
                            ))
                        }
                    </div>
                    <StyledPlusButton type={'button'}
                                      variant={'tertiary'}
                                      onClick={(e: any) => {
                                          e.stopPropagation();
                                          push('')
                                      }
                                      }>Agregar observación</StyledPlusButton>
                </div>
            }}/>
    </Container>
}
