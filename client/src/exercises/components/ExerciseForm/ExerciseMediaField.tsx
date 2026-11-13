import {useRef, useState} from "react";
import {Badge, Button, Input, Modal, SegmentedControl, Text, VideoFrame} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faXmark} from "@fortawesome/free-solid-svg-icons";
import {Media} from "../../exercise.interface";
import {mediaSrc} from "../../exercise.utils";
import {
    isUploadableImageUrl,
    isVideoFile,
    isVideoUrl,
    MAX_MEDIA_BYTES,
    MEDIA_TYPES,
    UPLOAD_URL_HOSTS
} from "../../../shared/utils/file.utils";
import {ExerciseService} from "../../exercise.service";
import {ExerciseThumbnail} from "../ExerciseThumbnail/ExerciseThumbnail";

interface Props {
    images: Media[];
    videos: Media[];
    onChange: (media: { images: Media[], videos: Media[] }) => void;
}

type MediaKind = 'image' | 'video';

const tileClassName = 'relative aspect-[3/4] overflow-hidden rounded-lg border border-line-muted bg-surface-sunken';

const RemoveButton = ({onClick, label}: { onClick: () => void, label: string }) => (
    <button type={'button'} onClick={onClick} aria-label={label}
            className={'absolute top-sm right-sm z-10 flex size-[28px] cursor-pointer items-center justify-center rounded-full border-0 bg-inverse/70 text-fg-inverse'}>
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
 * Imágenes y videos del ejercicio (sección 2 del formulario): una grilla de
 * miniaturas, la primera imagen marcada como portada, y una tarjeta para subir
 * un archivo o pegar una URL.
 */
export const ExerciseMediaField = ({images, videos, onChange}: Props) => {
    const fileInput = useRef<HTMLInputElement>(null);
    const [adding, setAdding] = useState(false);
    const [url, setUrl] = useState('');
    const [urlKind, setUrlKind] = useState<MediaKind>('image');
    const [error, setError] = useState<string>();
    /** Porcentaje subido del archivo elegido; `undefined` si no se está subiendo nada. */
    const [uploading, setUploading] = useState<number>();

    const add = (kind: MediaKind, media: Media) => onChange(kind === 'image'
        ? {images: [...images, media], videos}
        : {images, videos: [...videos, media]});

    const closeModal = () => {
        if (uploading !== undefined) return;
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

    const onAddUrl = () => {
        const trimmed = url.trim();
        if (!/^https?:\/\//i.test(trimmed)) {
            setError('Pegá una URL que empiece con http:// o https://');
            return;
        }
        if (urlKind === 'image' && !isUploadableImageUrl(trimmed)) {
            setError(`Las imágenes por URL tienen que venir de ${UPLOAD_URL_HOSTS.join(' o ')}. Si es de otro sitio, descargala y subila como archivo.`);
            return;
        }
        add(urlKind, {url: trimmed});
        closeModal();
    };

    return (
        <div className={'grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-md'}>
            {images.map((image, index) => (
                <div key={`image-${index}`} className={tileClassName}>
                    <ExerciseThumbnail src={mediaSrc(image)} alt={`Imagen ${index + 1}`} className={'size-full'}/>
                    <RemoveButton label={`Quitar imagen ${index + 1}`}
                                  onClick={() => onChange({images: images.filter((_, i) => i !== index), videos})}/>
                    {index === 0 && (
                        <Badge intent={'brand'} variant={'solid'} size={'xs'} shape={'rounded'}
                               className={'absolute bottom-md left-1/2 -translate-x-1/2'}>Portada</Badge>
                    )}
                </div>
            ))}
            {videos.map((video, index) => (
                <div key={`video-${index}`} className={tileClassName}>
                    <VideoPreview media={video}/>
                    <RemoveButton label={`Quitar video ${index + 1}`}
                                  onClick={() => onChange({images, videos: videos.filter((_, i) => i !== index)})}/>
                </div>
            ))}
            <button type={'button'} onClick={() => setAdding(true)}
                    className={'flex aspect-[3/4] cursor-pointer flex-col items-center justify-center gap-sm rounded-lg border-[1.5px] border-dashed border-line-strong bg-transparent p-md text-center hover:bg-surface-sunken'}>
                <span aria-hidden={true} className={'text-xlg leading-none text-brand-fg'}>+</span>
                <Text tag={'span'} size={'xs'} weight={'semiBold'}>Subir imagen o video</Text>
                <Text tag={'span'} size={'xxs'} color={'subtle'}>o pegá una URL</Text>
            </button>

            <Modal open={adding} onClose={closeModal} size={'sm'} title={'Agregar imagen o video'}
                   footer={<>
                       <Button type={'button'} variant={'ghost'} intent={'neutral'} onClick={closeModal}
                               disabled={uploading !== undefined}>Cancelar</Button>
                       <Button type={'button'} intent={'brand'} onClick={onAddUrl}
                               disabled={!url.trim() || uploading !== undefined}>Agregar URL</Button>
                   </>}>
                <div className={'flex flex-col gap-lg'}>
                    <input ref={fileInput} type={'file'} accept={[...MEDIA_TYPES.image, ...MEDIA_TYPES.video].join(',')} className={'hidden'}
                           onChange={event => onFileSelected(event.target.files?.[0])}/>
                    <Button type={'button'} variant={'outline'} intent={'neutral'} fullWidth onClick={() => fileInput.current?.click()}
                            disabled={uploading !== undefined}>
                        {uploading === undefined ? 'Elegir un archivo' : `Subiendo… ${uploading}%`}
                    </Button>
                    <Text size={'xs'} color={'subtle'} align={'center'}>o pegá una URL</Text>
                    <SegmentedControl label={'Tipo de medio'} variant={'pill'} size={'sm'} fullWidth value={urlKind} onChange={setUrlKind}
                                      options={[{value: 'image', label: 'Imagen'}, {value: 'video', label: 'Video'}]}/>
                    <Input value={url}
                           label={'URL'}
                           type={'url'}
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
