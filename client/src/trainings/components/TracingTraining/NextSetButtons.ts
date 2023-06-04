import {faArrowCircleDown, faArrowCircleUp, faMinusCircle} from "@fortawesome/free-solid-svg-icons";
import {NextSet} from "../../training.utils";
import {ThemeColorIndex} from "@consus/react-ui-v2";

export interface NextSetButtonConfig {
    icon: any;
    color: ThemeColorIndex;
    value: NextSet;
    text: string;
}

export const NextSetButtons: NextSetButtonConfig[] = [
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
