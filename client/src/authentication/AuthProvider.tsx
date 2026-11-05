import React from "react";
import {AppState, Auth0Provider} from "@auth0/auth0-react";
import {config} from "../core/config";
import {replaceTo} from "../shared/history";
import {basename} from "../basename";
import {useAuth0Session} from "./auth0Session";

/* `replaceTo` agrega el prefijo de la app: `history` no lo conoce. */
const onRedirectCallback = (appState?: AppState) => {
    replaceTo(appState?.returnTo || '/');
};

const Auth0Session = ({children}: { children: React.ReactNode }) => {
    useAuth0Session();
    return <>{children}</>;
};

/**
 * Login con Auth0 (Universal Login), igual que el diario. La sesión se guarda en
 * `localStorage` con refresh tokens: sobrevive a cerrar la app (PWA) y con la
 * app abierta sin conexión el usuario sigue logueado.
 */
export const AuthProvider = ({children}: { children: React.ReactNode }) => (
    <Auth0Provider domain={config.auth0.domain}
                   clientId={config.auth0.clientId}
                   onRedirectCallback={onRedirectCallback}
                   cacheLocation={'localstorage'}
                   useRefreshTokens={true}
                   authorizationParams={{
                       redirect_uri: `${window.location.origin}${basename}/`,
                       audience: config.auth0.audience,
                       scope: "openid profile email offline_access",
                   }}>
        <Auth0Session>{children}</Auth0Session>
    </Auth0Provider>
);
