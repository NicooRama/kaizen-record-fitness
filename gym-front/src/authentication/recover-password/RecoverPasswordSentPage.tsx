/** @jsxImportSource @emotion/react */
import {RecoverPasswordEmailSentPage} from "@consus/react-forms-v2";
import {LocationDescriptorObject} from "history";
import {useLocation} from "react-router-dom";

interface Props {
}

export const RecoverPasswordSentPage = ({}: Props) => {
    const location: LocationDescriptorObject<{ message: string }> = useLocation();

    return (
        <RecoverPasswordEmailSentPage message={location?.state?.message as string}/>
    )
};
