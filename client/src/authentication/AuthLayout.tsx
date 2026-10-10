import React from "react";
import {PageContainer} from "@consus/react-ui";

/**
 * El marco de las pantallas de cuenta: una columna angosta y centrada. No hay
 * diseño propio para estas pantallas, así que usan los formularios de
 * `@consus/react-forms` tal cual vienen.
 */
export const AuthLayout = ({children}: React.PropsWithChildren) => (
    <PageContainer maxWidth={480} rhythm={'md'} className={"max-sm:py-5 sm:py-x2"}>
        {children}
    </PageContainer>
);
