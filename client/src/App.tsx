import React from 'react';
import './App.css';
import {ThemeProvider} from "@emotion/react";
import {theme} from "./theme";
import {ToastContainer} from "react-toastify";
import {ConsusGlobalStyles, SidebarProvider, toastContainerConfig} from "@consus/react-ui-v2";
import {ConsusFormGlobalStyles} from "@consus/react-forms-v2";
import {Routes} from './routes';
import './shared/dateformat.spanish';
import {FitnessSidebar} from "./core/FitnessSidebar";
import {QueryClient, QueryClientProvider} from 'react-query'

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
                        <Routes/>
                    </SidebarProvider>
                </QueryClientProvider>
            </ThemeProvider>
        </div>
    );
}

export default App;
