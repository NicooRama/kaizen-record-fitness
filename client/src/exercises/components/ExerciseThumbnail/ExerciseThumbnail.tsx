import {useState} from "react";
import clsx from "clsx";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faImage} from "@fortawesome/free-regular-svg-icons";
import {useHoverZoom} from "../../../shared/components/imageZoom/useHoverZoom";
import {ImageZoom} from "../../../shared/components/imageZoom/ImageZoom";

interface Props {
    src?: string;
    alt: string;
    className?: string;
    /** `cover` para las grillas; `contain` cuando se tiene que ver el ejercicio entero. */
    fit?: 'cover' | 'contain';
    /** Panel de zoom al pasar el mouse (como en stockear), para las miniaturas chicas. */
    zoomOnHover?: boolean;
    /** El nombre que se muestra al pie del zoom. */
    name?: string;
}

/**
 * La imagen de un ejercicio sobre el fondo hundido del diseño. Si no hay imagen
 * o no carga, queda el fondo con un ícono: muchas fotos vienen de URLs externas
 * que se caen, y una imagen rota en la grilla se ve peor que el placeholder.
 */
export const ExerciseThumbnail = ({src, alt, className, fit = 'cover', zoomOnHover = false, name = ''}: Props) => {
    const [failedSrc, setFailedSrc] = useState<string>();
    const showImage = !!src && failedSrc !== src;
    const {anchor, origin, handlers, close} = useHoverZoom(zoomOnHover && showImage);

    return (
        <div className={clsx('flex items-center justify-center overflow-hidden bg-surface-sunken text-fg-subtle', zoomOnHover && showImage && 'cursor-zoom-in', className)}
             {...handlers}>
            {showImage
                ? <img src={src} alt={alt} loading={'lazy'} onError={() => setFailedSrc(src)}
                       className={clsx('size-full', fit === 'cover' ? 'object-cover' : 'object-contain')}/>
                : <FontAwesomeIcon icon={faImage} size={'2x'} aria-hidden={true}/>}
            {anchor && src && (
                <ImageZoom anchor={anchor} src={src} name={name} origin={origin}
                           onError={() => {
                               setFailedSrc(src);
                               close();
                           }}/>
            )}
        </div>
    );
};
