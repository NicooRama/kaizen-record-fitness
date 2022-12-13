import {useState} from "react";

export const useSwitchView = (views: any, initialView: any) => {
    const [view, setView] = useState<any>(initialView);

    const changeView = () => {
        setView(views[view.changeTo as any]);
    };

    return [view, changeView];
}
