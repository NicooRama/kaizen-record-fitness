import React from 'react';
import './App.css';
import {theme} from "./theme";
import {ToastContainer} from "react-toastify";
import {ConsusGlobalStyles, SidebarProvider, toastContainerConfig} from "@consus/react-ui";
import {ConsusFormGlobalStyles} from "@consus/react-forms";
import {Routes} from './routes';
import 'react-toastify/dist/ReactToastify.css';
import './shared/dateformat.spanish';
import {FitnessSidebar} from "./core/FitnessSidebar";
import {QueryClient, QueryClientProvider} from "react-query";
import {ErrorBoundary} from 'react-error-boundary';
import {ErrorPage} from "./shared/components/ErrorPage/ErrorPage";
import {ThemeProvider} from "styled-components";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: Infinity,
            refetchOnMount: true,
            refetchOnWindowFocus: false,
        },
    },
})

function App() {
    return (
        <div>
            <ThemeProvider theme={theme}>
                <QueryClientProvider client={queryClient}>
                    <SidebarProvider>
                        <FitnessSidebar/>
                        <ToastContainer {...toastContainerConfig as any} />
                        <ConsusGlobalStyles/>
                        <ConsusFormGlobalStyles/>
                        <ErrorBoundary
                            FallbackComponent={ErrorPage}
                            onReset={() => {
                                // reset the state of your app so the error doesn't happen again
                            }}
                        >
                            <Routes/>
                        </ErrorBoundary>
                    </SidebarProvider>
                </QueryClientProvider>
            </ThemeProvider>
        </div>
    );
}

export default App;
