

import { useLocation } from "react-router-dom";
import {LocationDescriptorObject} from "history";
import { ActivationEmailSentPage } from "@consus/react-forms";

export const ActivationSentPage = () => {
    const location: LocationDescriptorObject<{message: string}> = useLocation();
    return <ActivationEmailSentPage title={"¡Activacion enviada!"} message={location?.state?.message as string} />
};
