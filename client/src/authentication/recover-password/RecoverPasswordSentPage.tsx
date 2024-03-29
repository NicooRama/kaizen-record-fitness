
import {RecoverPasswordEmailSentPage} from "@consus/react-forms";
import {LocationDescriptorObject} from "history";
import {useLocation} from "react-router-dom";

export const RecoverPasswordSentPage = () => {
    const location: LocationDescriptorObject<{ message: string }> = useLocation();

    return <RecoverPasswordEmailSentPage message={location?.state?.message as string}/>
};
