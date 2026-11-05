import React, {useMemo} from 'react';
import {AppSidebar, fontAwesomeToIcon, SidebarNavSection, useActiveSidebarButton} from '@consus/react-ui';
import {faCalendarCheck, faDownload, faDumbbell, faHouse, faListCheck, faSliders} from '@fortawesome/free-solid-svg-icons';
import {useIsAdmin, useIsAuthenticationLoading, useLoggedIn, useUserData} from "../authentication/authentication.hooks";
import {useCanInstall} from '../pwa/install';

const KaizenLogo = () => (
    <img src={`${import.meta.env.BASE_URL}logo192.png`} alt={''} className={'size-[28px] flex-none rounded-md object-contain'}/>
);

/**
 * El menú de Kaizen Fitness.
 *
 * Las secciones siguen el plan del rediseño: "Seguimiento" es lo que se usa en el
 * gimnasio (entrenamientos, corridas), "Información" es el catálogo
 * (ejercicios, rutinas) y "Backoffice" son los valores configurables. Cada
 * módulo agrega su entrada cuando se migra al front nuevo.
 */
export const KaizenFitnessSidebar = ({children}: React.PropsWithChildren) => {
    const isLoggedIn = useLoggedIn();
    const user = useUserData();
    const isAuthenticationLoading = useIsAuthenticationLoading();
    const [isAdmin] = useIsAdmin();
    const canInstall = useCanInstall();

    const sections: SidebarNavSection[] = useMemo(() => isLoggedIn ? [
        {
            id: 'tracking',
            title: 'Seguimiento',
            items: [
                {
                    id: 'home',
                    to: '/',
                    label: 'Inicio',
                    icon: fontAwesomeToIcon(faHouse),
                },
                {
                    id: 'trainings',
                    to: '/entrenamientos',
                    label: 'Entrenamientos',
                    icon: fontAwesomeToIcon(faCalendarCheck),
                },
            ],
        },
        {
            id: 'information',
            title: 'Información',
            items: [
                {
                    id: 'exercises',
                    to: '/ejercicios',
                    label: 'Ejercicios',
                    icon: fontAwesomeToIcon(faDumbbell),
                },
                {
                    id: 'routines',
                    to: '/rutinas',
                    label: 'Rutinas',
                    icon: fontAwesomeToIcon(faListCheck),
                },
            ],
        },
        ...(isAdmin ? [{
            id: 'backoffice',
            title: 'Backoffice',
            items: [
                {
                    id: 'statics',
                    to: '/estaticos',
                    label: 'Estáticos',
                    icon: fontAwesomeToIcon(faSliders),
                },
            ],
        }] : []),
        // Solo mientras no está instalada y el navegador lo permite.
        ...(canInstall ? [{
            id: 'app',
            title: 'App',
            items: [
                {
                    id: 'install',
                    to: '/instalar',
                    label: 'Instalar app',
                    icon: fontAwesomeToIcon(faDownload),
                },
            ],
        }] : []),
    ] : [], [isLoggedIn, isAdmin, canInstall]);

    const active = useActiveSidebarButton(sections.flatMap(section => section.items));

    const account = isLoggedIn && user ? {name: user.username} : undefined;

    return (
        <AppSidebar sections={sections}
                    active={active}
                    searchable={false}
                    brand={{name: 'Kaizen Fitness', logo: <KaizenLogo/>, to: '/'}}
                    account={account}
                    loadingAccount={isAuthenticationLoading}
                    signInTo={'/ingresar'}
                    signOutTo={'/salir'}>
            {children}
        </AppSidebar>
    );
};
