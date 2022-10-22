import {toast} from "react-toastify";
import {Notifier} from "./notifier.interface";

export const createToastNotifier = (defaultMessage: string): Notifier => (
    {
        showError: (message?: string) => toast.error(message || defaultMessage)
    }
)
