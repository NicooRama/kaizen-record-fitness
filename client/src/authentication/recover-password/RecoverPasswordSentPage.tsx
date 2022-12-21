/** @jsxImportSource @emotion/react */
import {RecoverPasswordEmailSentPage} from "@consus/react-forms-v2";
import {LocationDescriptorObject} from "history";
import {useLocation} from "react-router-dom";

export const RecoverPasswordSentPage = () => {
    const location: LocationDescriptorObject<{ message: string }> = useLocation();

    return <RecoverPasswordEmailSentPage message={location?.state?.message as string}/>
};
