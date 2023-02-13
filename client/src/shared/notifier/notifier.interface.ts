export interface Notifier {
    showError: (message?: string | boolean) => void;
    showSuccess: (message: string) => void;
}
