import {faArrowCircleDown, faArrowCircleUp, faMinusCircle} from "@fortawesome/free-solid-svg-icons";
import {NextSet} from "../../training.utils";

export const NextSetButtons = [
    {
        icon: faArrowCircleUp,
        color: 'success.normal',
        value: NextSet.increase,
        text: 'Aumenta',
    },
    {
        icon: faArrowCircleDown,
        color: 'error.normal',
        value: NextSet.decrease,
        text: 'Disminui',
    },
    {
        icon: faMinusCircle,
        color: 'warn.dark',
        value: NextSet.keep,
        text: 'Mantene',
    },
];
