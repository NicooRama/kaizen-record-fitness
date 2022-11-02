/** @jsxImportSource @emotion/react */

import { useEffect } from "react";
import { logout } from "../authentication.actions";

export const LogoutPage = () => {
    useEffect(() => {
        logout();
    }, []);

    return (<div>
    </div>)
};
