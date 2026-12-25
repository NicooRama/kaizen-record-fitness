/** Lo que hay en el portapapeles: una imagen (como archivo) o un texto. */
export interface ClipboardContent {
    file?: File;
    text?: string;
}

const pastedName = (type: string) => `pegada-${Date.now()}.${type.split('/')[1] || 'png'}`;

/** La imagen o el texto de un evento `paste` (Ctrl+V). */
export const clipboardEventContent = (event: ClipboardEvent): ClipboardContent => {
    const data = event.clipboardData;
    if (!data) return {};
    const item = Array.from(data.items).find(entry => entry.kind === 'file' && entry.type.startsWith('image/'));
    const file = item?.getAsFile();
    if (file) {
        return {file: file.name && file.name !== 'image.png' ? file : new File([file], pastedName(file.type), {type: file.type})};
    }
    return {text: data.getData('text/plain')?.trim() || undefined};
};

/**
 * Lee el portapapeles desde un botón (sin Ctrl+V). El navegador pide permiso la
 * primera vez; si no lo da, o no soporta leer imágenes, cae al texto.
 */
export const readClipboard = async (): Promise<ClipboardContent> => {
    if (navigator.clipboard?.read) {
        try {
            for (const item of await navigator.clipboard.read()) {
                const type = item.types.find(entry => entry.startsWith('image/'));
                if (type) {
                    const blob = await item.getType(type);
                    return {file: new File([blob], pastedName(type), {type})};
                }
            }
        } catch {
            /* sin permiso o sin soporte: se intenta con el texto */
        }
    }
    const text = await navigator.clipboard?.readText?.().catch(() => undefined);
    return {text: text?.trim() || undefined};
};

/** Si el foco está en un campo donde pegar texto tiene sentido por sí mismo. */
export const isEditableTarget = (target: EventTarget | null) => {
    const element = target as HTMLElement | null;
    return !!element && (element.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName));
};
