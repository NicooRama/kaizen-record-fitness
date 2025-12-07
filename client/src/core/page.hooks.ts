import {useHistory} from "react-router-dom";
import {isMiddleClick} from "../shared/lib/@consus/js-utils/EventUtils";
import {basename} from "../basename";

export const usePageHooks = (baseUrl: string) => {
    const history = useHistory();

    const cleanFilters = () => {
        history.push({
            search: ''
        });
    }

    const viewDetails = (event: any, {_id}: { _id?: string }) => {
        if (isMiddleClick(event)) {
            window.open(`${basename}/${baseUrl}/${_id}`, "_blank");
            return;
        }

        history.push(`/${baseUrl}/${_id}`);
    };

    return {
        cleanFilters,
        viewDetails
    }
}
