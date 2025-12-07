import {
    faCalendarAlt,
    faClock,
    faSortAlphaDown,
    faSortAlphaUp,
    faSortAmountDown,
    faSortAmountUp
} from "@fortawesome/free-solid-svg-icons";
import {SortSelect} from "../../shared/lib/@consus/react-ui/GridData/SortSelect/SortSelect";

const sortOptions = [
    { value: '-updatedAt', label: 'Última actualización (reciente primero)', icon: faClock },
    { value: 'updatedAt', label: 'Última actualización (antiguo primero)', icon: faClock },
    { value: 'name', label: 'Nombre (A-Z)', icon: faSortAlphaDown },
    { value: '-name', label: 'Nombre (Z-A)', icon: faSortAlphaUp },
    { value: 'startDate', label: 'Fecha de inicio (antiguo primero)', icon: faCalendarAlt },
    { value: '-startDate', label: 'Fecha de inicio (reciente primero)', icon: faCalendarAlt },
    { value: 'routine.name', label: 'Nombre de rutina (A-Z)', icon: faSortAmountDown },
    { value: '-routine.name', label: 'Nombre de rutina (Z-A)', icon: faSortAmountUp },
];

export interface TrainingSortSelectorProps {
    className?: string;
}

export const TrainingSortSelector = ({
    className,
}: TrainingSortSelectorProps) => {
    return (
        <SortSelect
            className={className}
            options={sortOptions}
            defaultOption="-updatedAt"
            text="Ordenar por"
        />
    );
};
