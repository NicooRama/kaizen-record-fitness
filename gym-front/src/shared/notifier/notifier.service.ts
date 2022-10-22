import { messages } from "../../core/messages";
import {createToastNotifier} from "./ToastNotifier";
import {Notifier} from "./notifier.interface";

export const NotifierService: Notifier = createToastNotifier(messages.defaultError)
