import {Button, Card, FlexContainer, LoaderWrapper, Text} from "@consus/react-ui"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import {FormDateTimeInput, FormInput, StandardValidations} from "@consus/react-forms";
import styled from 'styled-components';


const Container = styled(Card)`
    display: flex;
    gap: ${({theme}: any) => theme.spacing.md}px;
    flex-direction: column;
`

interface RunningFormProps {
    onSubmit: (values: any) => Promise<void>;
}

const DurationContainer = styled.div`
    display: flex;
    gap: ${({theme}: any) => theme.spacing.xxs}px;
`

const TimeNumberInput = styled(FormInput)`
    max-width: 73px;
`

const InputText = styled(Text)`
    margin-top: ${({theme}: any) => theme.spacing.sm}px;
`

const validationSchema = () => Yup.object().shape({
    date: StandardValidations.date(),
    duration: Yup.object().shape({
        hours: Yup.number().nullable(),
        minutes: Yup.number().nullable().required('Debe ingresar los minutos'),
        seconds: Yup.number().nullable().required('Debe ingresar los segundos'),
    }),
    distance: Yup.number().required('Debe ingresar los kms'),
    rate: Yup.object().shape(
        {
            minutes: Yup.number().nullable().required('Debe ingresar los minutos'),
            seconds: Yup.number().nullable().required('Debe ingresar los segundos'),
        }
    )
});

const initialValues = () => ({
    date: new Date(),
    duration: {
        hours: '',
        minutes: '',
        seconds: ''
    },
    distance: '',
    rate: {
        minutes: '',
        seconds: ''
    },
});

const normalizeNumber = (number: number) => Number(number || 0);
const hoursToSeconds = (number: number) => normalizeNumber(number) * 3600;
const minutesToSeconds = (number: number) => normalizeNumber(number) * 60;

export const RunningForm = ({
                                onSubmit,
                            }: RunningFormProps) => {
    const handleSubmit = async (values: any, {setSubmitting}: any) => {
        setSubmitting(true);
        try {
            const running = {
                date: values.date,
                duration: hoursToSeconds(values.duration.hours) + minutesToSeconds(values.duration.minutes) + normalizeNumber(values.duration.seconds),
                distance: values.distance,
                rate: minutesToSeconds(values.rate.minutes) + normalizeNumber(values.rate.seconds),
            }
            await onSubmit(running);
        } catch (e) {
            setSubmitting(false);
            console.error(e);
        }
        setSubmitting(false);
    }

    return <Formik
        initialValues={initialValues()}
        validationSchema={validationSchema()}
        enableReinitialize={true}
        onSubmit={handleSubmit}
    >
        {({
              handleSubmit,
              isSubmitting,
          }) => (
            //@ts-ignore
            <Form>
                <Container>
                    <Text size={'md'} weight={'bold'}>Registrar corrida</Text>
                    <FormDateTimeInput name={'date'} timeName={'time'} label={'Fecha'}/>
                    <FlexContainer gap={'xxs'} direction={'column'}>
                        <Text size={'sm'}>Duración</Text>
                        <DurationContainer>
                            <TimeNumberInput name={'duration.hours'} type={'number'} placeholder={'00'} min={1} max={60}
                                             step={1}
                                             fast/>
                            <InputText>:</InputText>
                            <TimeNumberInput name={'duration.minutes'} type={'number'} placeholder={'00\''} min={1}
                                             max={60}
                                             step={1} fast/>
                            <InputText>:</InputText>
                            <TimeNumberInput name={'duration.seconds'} type={'number'} placeholder={'00"'} min={1}
                                             max={60}
                                             step={1} fast/>
                        </DurationContainer>
                    </FlexContainer>
                    <FormInput name={'distance'} type={'number'} label={'Distancia'} placholder={'En kms'} fast/>
                    <FlexContainer gap={'xxs'} direction={'column'}>
                        <Text size={'sm'}>Velocidad media</Text>
                        <DurationContainer>
                            <TimeNumberInput name={'rate.minutes'} type={'number'} placeholder={'00\''} min={1} max={60}
                                             step={1}
                                             fast/>
                            <InputText>:</InputText>
                            <TimeNumberInput name={'rate.seconds'} type={'number'} placeholder={'00"'} min={1} max={60}
                                             step={1}
                                             fast/>
                            <InputText>/kms</InputText>
                        </DurationContainer>
                    </FlexContainer>
                    <LoaderWrapper loading={isSubmitting} center={true}>
                        <Button type={'submit'} onClick={handleSubmit}>Guardar</Button>
                    </LoaderWrapper>
                </Container>
            </Form>
        )}
    </Formik>
}
