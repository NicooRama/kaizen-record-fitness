import {Suspense} from "react";
import {Navigate, Route, Routes as RouterRoutes} from "react-router-dom";
import {Loader} from "@consus/react-ui";
import {authenticationRoutes} from "./authentication/authentication.routes";
import {homeRoutes} from "./home/home.routes";
import {exerciseRoutes} from "./exercises/exercise.routes";
import {routineRoutes} from "./routines/routine.routes";
import {trainingRoutes} from "./trainings/training.routes";
import {staticRoutes} from "./statics/static.routes";
import {pwaRoutes} from "./pwa/pwa.routes";

export const Routes = () => {
    return (
        // flex-1: las pantallas con barra de acciones al pie (formularios) ocupan todo el alto.
        <main className={'flex flex-1 flex-col'}>
            {/* Cada pantalla se descarga al entrar (lazyPage): mientras tanto, el loader. */}
            <Suspense fallback={<Loader center/>}>
                <RouterRoutes>
                    {homeRoutes()}
                    {authenticationRoutes()}
                    {exerciseRoutes()}
                    {routineRoutes()}
                    {trainingRoutes()}
                    {staticRoutes()}
                    {pwaRoutes()}
                    <Route path='*' element={<Navigate to='/' replace/>}/>
                </RouterRoutes>
            </Suspense>
        </main>
    )
}
