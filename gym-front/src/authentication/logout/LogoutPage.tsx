/** @jsxImportSource @emotion/react */

import { useEffect } from "react";
import { logout } from "../authentication.actions";

interface Props {
}

export const LogoutPage = ({}: Props) => {
    useEffect(() => {
        logout();
    }, []);

    return (<div>
    </div>)
};
