import {createToastNotifier, Notifier} from "@consus/react-ui";
import {messages} from "../core/messages";

export const NotifierService: Notifier = createToastNotifier(messages.defaultError)
