import {useEffect, useRef, useState} from "react";
import {rectSortingStrategy, arrayMove} from "@dnd-kit/sortable";
import {Badge, Button, Input, Modal, SegmentedControl, Text, VideoFrame} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faXmark} from "@fortawesome/free-solid-svg-icons";
import {Media} from "../../exercise.interface";
import {mediaSrc} from "../../exercise.utils";
import {isVideoFile, isVideoUrl, MAX_MEDIA_BYTES, MEDIA_TYPES} from "../../../shared/utils/file.utils";
import {ClipboardContent, clipboardEventContent, isEditableTarget, readClipboard} from "../../../shared/utils/clipboard.utils";
import {DragHandle, SortableItem, SortableList} from "../../../shared/components/sortable/Sortable";
import {ExerciseService} from "../../exercise.service";
import {ExerciseThumbnail} from "../ExerciseThumbnail/ExerciseThumbnail";

interface Props {
    images: Media[];
    videos: Media[];
    onChange: (media: { images: Media[], videos: Media[] }) => void;
}

type MediaKind = 'image' | 'video';

const tileClassName = 'relative aspect-[3/4] overflow-hidden rounded-lg border border-line-muted bg-surface-sunken';
const overlayButtonClassName = 'absolute top-sm z-10 flex size-[28px] items-center justify-center rounded-full border-0 bg-inverse/70 text-fg-inverse';

const RemoveButton = ({onClick, label}: { onClick: () => void, label: string }) => (
    <button type={'button'} onClick={onClick} aria-label={label} className={`${overlayButtonClassName} right-sm cursor-pointer`}>
        <FontAwesomeIcon icon={faXmark}/>
    </button>
);

const VideoPreview = ({media}: { media: Media }) => {
    const src = mediaSrc(media);
    if (!src) return null;
    if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) {
        return <video src={src} className={'size-full object-cover'} muted controls/>;
    }
    return <VideoFrame videoUrl={src} className={'size-full'}/>;
};

/**
 * Un id estable por cada media, para poder arrastrarlas: el orden cambia pero el
 * objeto es el mismo. El WeakMap no retiene las que ya no se usan.
 */
const mediaIds = new WeakMap<Media, string>();
let nextMediaId = 0;
const idOf = (media: Media) => {
    if (!mediaIds.has(media)) mediaIds.set(media, `media-${nextMediaId++}`);
    return mediaIds.get(media) as string;
};

const move = (list: Media[], fromId: string, toId: string) =>
    arrayMove(list, list.findIndex(media => idOf(media) === fromId), list.findIndex(media => idOf(media) === toId));

/**
 * Imágenes y videos del ejercicio (sección 2 del formulario): una grilla de
 * miniaturas que se reordenan arrastrando (la primera imagen es la portada), y
 * una tarjeta para subir un archivo, pegar una URL o pegar una imagen del
 * portapapeles. Ctrl+V con una imagen copiada también la sube sin abrir nada.
 */
export const ExerciseMediaField = ({images, videos, onChange}: Props) => {
    const fileInput = useRef<HTMLInputElement>(null);
    const [adding, setAdding] = useState(false);
    const [url, setUrl] = useState('');
    const [urlKind, setUrlKind] = useState<MediaKind>('image');
    const [error, setError] = useState<string>();
    /** Porcentaje subido del archivo elegido; `undefined` si no se está subiendo nada. */
    const [uploading, setUploading] = useState<number>();
    /** Mientras el server descarga la imagen de una URL. */
    const [fetchingUrl, setFetchingUrl] = useState(false);
    const busy = uploading !== undefined || fetchingUrl;

    const add = (kind: MediaKind, media: Media) => onChange(kind === 'image'
        ? {images: [...images, media], videos}
        : {images, videos: [...videos, media]});

    const closeModal = () => {
        if (busy) return;
        setAdding(false);
        setUrl('');
        setUrlKind('image');
        setError(undefined);
    };

    const onFileSelected = async (file?: File) => {
        if (!file) return;
        const kind: MediaKind = isVideoFile(file) ? 'video' : 'image';
        if (!MEDIA_TYPES[kind].includes(file.type)) {
            setError(kind === 'video' ? 'El video tiene que ser MP4, WebM o MOV.' : 'La imagen tiene que ser PNG, JPG, WebP o GIF.');
            return;
        }
        if (file.size > MAX_MEDIA_BYTES[kind]) {
            setError(`El archivo pesa más de ${MAX_MEDIA_BYTES[kind] / 1024 / 1024} MB.`);
            return;
        }
        setError(undefined);
        setUploading(0);
        try {
            const {storedUrl} = await ExerciseService.uploadMedia(file, setUploading);
            add(kind, {storedUrl});
            setAdding(false);
        } catch (uploadError: any) {
            setError(uploadError?.response?.data?.detail || 'No se pudo subir el archivo. Probá de nuevo.');
        } finally {
            setUploading(undefined);
            if (fileInput.current) fileInput.current.value = '';
        }
    };

    const addUrl = async (value: string, kind: MediaKind) => {
        const trimmed = value.trim();
        if (!/^https?:\/\//i.test(trimmed)) {
            setError('Pegá una URL que empiece con http:// o https://');
            return;
        }
        if (kind === 'video') {
            add('video', {url: trimmed});
            closeModal();
            return;
        }
        /* La imagen se copia al storage ahora: si la URL no sirve, el error se ve acá y no al guardar. */
        setError(undefined);
        setFetchingUrl(true);
        try {
            const {storedUrl} = await ExerciseService.uploadImageFromUrl(trimmed);
            add('image', {url: trimmed, storedUrl});
            setAdding(false);
            setUrl('');
        } catch (uploadError: any) {
            setError(uploadError?.response?.data?.detail || 'No se pudo traer la imagen de esa URL. Probá de nuevo.');
        } finally {
            setFetchingUrl(false);
        }
    };

    const onClipboard = ({file, text}: ClipboardContent) => {
        setAdding(true);
        if (file) return onFileSelected(file);
        if (text && /^https?:\/\//i.test(text)) {
            const kind = isVideoUrl(text) ? 'video' : 'image';
            setUrl(text);
            setUrlKind(kind);
            return addUrl(text, kind);
        }
        setError('No hay una imagen ni una URL en el portapapeles. Copiá la imagen (clic derecho → Copiar imagen) y probá de nuevo.');
    };

    const pasteFromButton = async () => onClipboard(await readClipboard());

    /*
     * Ctrl+V en cualquier parte del formulario: una imagen copiada se sube
     * directo. Un texto solo se toma si el foco no está en un campo (ahí pegar
     * es escribir) o si el modal está abierto y no se está pegando en la URL.
     */
    /* Sin dependencias: se vuelve a suscribir en cada render para usar el estado actual. */
    useEffect(() => {
        const listener = (event: ClipboardEvent) => {
            if (busy) return;
            const content = clipboardEventContent(event);
            if (content.file || (adding && content.text && !isEditableTarget(event.target))) {
                event.preventDefault();
                void onClipboard(content);
            }
        };
        document.addEventListener('paste', listener);
        return () => document.removeEventListener('paste', listener);
    });

    return (
        <div className={'grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-md'}>
            <SortableList ids={images.map(idOf)} strategy={rectSortingStrategy}
                          onMove={(fromId, toId) => onChange({images: move(images, fromId, toId), videos})}>
                {images.map((image, index) => (
                    <SortableItem key={idOf(image)} id={idOf(image)} className={tileClassName}>
                        <ExerciseThumbnail src={mediaSrc(image)} alt={`Imagen ${index + 1}`} className={'size-full'}/>
                        <DragHandle label={`Mover imagen ${index + 1}`} className={`${overlayButtonClassName} left-sm px-0`}/>
                        <RemoveButton label={`Quitar imagen ${index + 1}`}
                                      onClick={() => onChange({images: images.filter(other => other !== image), videos})}/>
                        {index === 0 && (
                            <Badge intent={'brand'} variant={'solid'} size={'xs'} shape={'rounded'}
                                   className={'absolute bottom-md left-1/2 -translate-x-1/2'}>Portada</Badge>
                        )}
                    </SortableItem>
                ))}
            </SortableList>
            <SortableList ids={videos.map(idOf)} strategy={rectSortingStrategy}
                          onMove={(fromId, toId) => onChange({images, videos: move(videos, fromId, toId)})}>
                {videos.map((video, index) => (
                    <SortableItem key={idOf(video)} id={idOf(video)} className={tileClassName}>
                        <VideoPreview media={video}/>
                        <DragHandle label={`Mover video ${index + 1}`} className={`${overlayButtonClassName} left-sm px-0`}/>
                        <RemoveButton label={`Quitar video ${index + 1}`}
                                      onClick={() => onChange({images, videos: videos.filter(other => other !== video)})}/>
                    </SortableItem>
                ))}
            </SortableList>
            <button type={'button'} onClick={() => setAdding(true)}
                    className={'flex aspect-[3/4] cursor-pointer flex-col items-center justify-center gap-sm rounded-lg border-[1.5px] border-dashed border-line-strong bg-transparent p-md text-center hover:bg-surface-sunken'}>
                <span aria-hidden={true} className={'text-xlg leading-none text-brand-fg'}>+</span>
                <Text tag={'span'} size={'xs'} weight={'semiBold'}>Subir imagen o video</Text>
                <Text tag={'span'} size={'xxs'} color={'subtle'}>o pegá una URL o una imagen (Ctrl+V)</Text>
            </button>

            <Modal open={adding} onClose={closeModal} size={'sm'} title={'Agregar imagen o video'}
                   footer={<>
                       <Button type={'button'} variant={'ghost'} intent={'neutral'} onClick={closeModal}
                               disabled={busy}>Cancelar</Button>
                       <Button type={'button'} intent={'brand'} onClick={() => addUrl(url, urlKind)}
                               disabled={!url.trim() || busy}>{fetchingUrl ? 'Trayendo la imagen…' : 'Agregar URL'}</Button>
                   </>}>
                <div className={'flex flex-col gap-lg'}>
                    <input ref={fileInput} type={'file'} accept={[...MEDIA_TYPES.image, ...MEDIA_TYPES.video].join(',')} className={'hidden'}
                           onChange={event => onFileSelected(event.target.files?.[0])}/>
                    <div className={'flex flex-col gap-sm'}>
                        <Button type={'button'} variant={'outline'} intent={'neutral'} fullWidth onClick={() => fileInput.current?.click()}
                                disabled={busy}>
                            {uploading === undefined ? 'Elegir un archivo' : `Subiendo… ${uploading}%`}
                        </Button>
                        <Button type={'button'} variant={'outline'} intent={'neutral'} fullWidth onClick={pasteFromButton} disabled={busy}>
                            Pegar del portapapeles
                        </Button>
                    </div>
                    <Text size={'xs'} color={'subtle'} align={'center'}>o pegá una URL de cualquier sitio</Text>
                    <SegmentedControl label={'Tipo de medio'} variant={'pill'} size={'sm'} fullWidth value={urlKind} onChange={setUrlKind}
                                      options={[{value: 'image', label: 'Imagen'}, {value: 'video', label: 'Video'}]}/>
                    <Input value={url}
                           label={'URL'}
                           type={'url'}
                           disabled={fetchingUrl}
                           placeholder={urlKind === 'video' ? 'https://youtube.com/…' : 'https://…/imagen.jpg'}
                           onTextChange={text => {
                               setUrl(text);
                               setError(undefined);
                               if (isVideoUrl(text)) setUrlKind('video');
                           }}/>
                    {error && <Text size={'xs'} intent={'danger'} role={'alert'}>{error}</Text>}
                </div>
            </Modal>
        </div>
    );
};
