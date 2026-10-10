import {BrowserRouter} from "react-router-dom";
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {Form, Formik} from "formik";
import * as Yup from 'yup'
import {Button} from "@consus/react-ui";

export const RouterDecorator = (Story: any) => (
    <BrowserRouter>
        <Story />
    </BrowserRouter>
);

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: Infinity,
            refetchOnMount: true,
            refetchOnWindowFocus: false,
        },
    },
})

const handleSubmit = (values: any) => {
    console.log(values);
}
export const FormikDecorator = ({
                                    schema = {
                                        test: Yup.string().required("Ingrese un nombre"),
                                        multiTest: Yup.array(),
                                    } as any,
                                    extraValues = {} as any,
                                    showButton = true,
                                } = {}) => (Story: any) => (
    <Formik
        initialValues={{
            test: '',
            multiTest: [],
            booleanTest: false,
            ...extraValues,
        }}
        validationSchema={Yup.object().shape(schema)}
        enableReinitialize={true}
        onSubmit={handleSubmit}
    >
        {({
              handleSubmit,
          }) => (
            <Form>
                <div style={{display: 'flex', gap: 16, flexDirection: 'column', flexWrap: 'wrap'}}>
                    <Story/>
                    {/** @ts-ignore **/}
                    {showButton && <Button type={'submit'} onClick={handleSubmit}>Aceptar</Button>}
                </div>
            </Form>
        )}
    </Formik>
);

export const QueryClientDecorator = (Story: any) => (
    <QueryClientProvider client={queryClient}>
        <Story />
    </QueryClientProvider>
);

function range(start: number, end: number) {
    return Array(end - start + 1)
        .fill('')
        .map((_, idx) => start + idx)
}

export const makeControlForObjectArray = (
    items: any[],
    key: string,
    type = 'select',
    defaultValue: any = null,
) => {
    return {
        options: range(0, items.length - 1),
        mapping: items,
        control: {
            type,
            labels: items.reduce((acumm, value, index) => {
                acumm[index] = value[key]
                return acumm
            }, {}),
        },
        defaultValue,
    }
}

export const makeControlForRender = (item: any, key: string) => ({
    options: Object.keys(item),
    defaultValue: key,
    control: {type: 'select'},
})
