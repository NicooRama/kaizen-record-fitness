import {render as testingLibraryRender} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {Form, Formik} from "formik";

export const RouterWrapper = ({children}: any) => (
    <MemoryRouter initialEntries={["/my/initial/route"]}>
        {children}
    </MemoryRouter>
)

export const render = (component: any, options = {}) => {
    return testingLibraryRender(component, options)
}

/** Compartido entre tests: limpiarlo con `testQueryClient.clear()` cuando un test depende de una respuesta distinta. */
export const testQueryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: Infinity,
            refetchOnMount: true,
            refetchOnWindowFocus: false,
        },
    },
})
export const QueryClientWrapper = ({children}: any) => (
    <QueryClientProvider client={testQueryClient}>
        {children}
    </QueryClientProvider>
)

export const FormikWrapper = ({children, options}: any) => {
    return (
        <Formik
            enableReinitialize={true}
            onSubmit={() => {
            }}
            {...options}
        >
            {() => (
                <Form>
                    {children}
                </Form>
            )}
        </Formik>
    )
}

export const createFormikWrapper = (options: any) => {
    return ({children}: any) => <FormikWrapper options={options}>{children}</FormikWrapper>
}

export const createRenderFunction = (...wrappers: any[]) => {
    return (component: any, options = {}) => testingLibraryRender(component, {wrapper: createWrapper(...wrappers), ...options});
}

export const renderWithEssentialWrappers = createRenderFunction(RouterWrapper, QueryClientWrapper);

const createWrapper = (...wrappers: any[]) => {
    return ({children}: any) => {
        return wrappers.reduce((acc, Wrapper) => {
            return <Wrapper>{acc}</Wrapper>
        }, children)
    }
}

