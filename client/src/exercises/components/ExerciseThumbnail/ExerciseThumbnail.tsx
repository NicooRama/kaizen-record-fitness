import {useState} from "react";
import clsx from "clsx";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faImage} from "@fortawesome/free-regular-svg-icons";

interface Props {
    src?: string;
    alt: string;
    className?: string;
    /** `cover` para las grillas; `contain` cuando se tiene que ver el ejercicio entero. */
    fit?: 'cover' | 'contain';
}

/**
 * La imagen de un ejercicio sobre el fondo hundido del diseño. Si no hay imagen
 * o no carga, queda el fondo con un ícono: muchas fotos vienen de URLs externas
 * que se caen, y una imagen rota en la grilla se ve peor que el placeholder.
 */
export const ExerciseThumbnail = ({src, alt, className, fit = 'cover'}: Props) => {
    const [failedSrc, setFailedSrc] = useState<string>();
    const showImage = !!src && failedSrc !== src;

    return (
        <div className={clsx('flex items-center justify-center overflow-hidden bg-surface-sunken text-fg-subtle', className)}>
            {showImage
                ? <img src={src} alt={alt} loading={'lazy'} onError={() => setFailedSrc(src)}
                       className={clsx('size-full', fit === 'cover' ? 'object-cover' : 'object-contain')}/>
                : <FontAwesomeIcon icon={faImage} size={'2x'} aria-hidden={true}/>}
        </div>
    );
};
