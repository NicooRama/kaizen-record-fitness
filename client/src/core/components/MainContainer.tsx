import React from "react";
import clsx from "clsx";
import { PageContainer } from "@consus/react-ui";

export interface MainContainerProps extends React.ComponentPropsWithRef<'div'> {
    children?: React.ReactNode;
}

/* El gutter horizontal de página, para lo que tenga que alinearse con el
   contenido desde fuera del flujo normal — las barras de encabezado pegajosas y
   el FormFooter fijo, que necesitan el mismo gutter sin heredar el espaciado
   vertical.

   Ya no es un par de paddings literales sino la custom property que publica el
   `PageContainer` de la librería: el valor vive en un solo lugar, así que cambiar
   el gutter de la página no deja las barras corridas. Ver
   `docs/ds-2026/05-patrones.md` en @consus/react-ui. */
export const mainContainerPaddingX = "px-[var(--consus-page-gutter,0px)]";

/* El contenedor estándar de todas las Page.

   Desde la migración a patrones es un `PageContainer` de @consus/react-ui con el
   ritmo vertical que ya tenía. Lo que aporta además del padding es PUBLICAR el
   ancho del gutter, que es lo que permite que una barra de encabezado se salga
   del gutter y vuelva a entrar sin conocer su valor.

   Se conserva el nombre y la firma porque son 237 call-sites; el componente en sí
   ya no decide nada propio.

   Nota heredada que sigue vigente: un `className` con padding sin variante
   (`p-lg`, `px-3`) le gana a estas clases desde el pool pre-compilado de
   @consus/react-ui. Para ajustar el padding de una page hay que usar variantes
   (`max-sm:` / `sm:`), no utilidades base. Ver la nota sobre orden de capas en
   src/index.css. */
export const MainContainer = ({children, className, ...props}: MainContainerProps) => {
    return (
        <PageContainer rhythm={'none'} className={clsx("max-sm:py-5 sm:py-9", className)} {...props}>
            {children}
        </PageContainer>
    );
};
