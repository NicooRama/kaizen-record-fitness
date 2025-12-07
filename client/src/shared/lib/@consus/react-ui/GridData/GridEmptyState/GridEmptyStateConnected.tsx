import {GridEmptyState, GridEmptyStateProps} from "./GridEmptyState";
import {useHistory} from "react-router-dom";

interface GridEmptyStateConnectedProps extends Omit<GridEmptyStateProps, 'cleanFilters'> {

}

export const GridEmptyStateConnected = (props: GridEmptyStateConnectedProps) => {
    const history = useHistory();

    const cleanFilters = () => {
        history.replace({
            search: ''
        });
    }

    return (
        <GridEmptyState {...props} cleanFilters={cleanFilters} />
    )
}
