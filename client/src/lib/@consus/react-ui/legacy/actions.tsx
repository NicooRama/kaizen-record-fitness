import { forwardRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { faEdit, faEye, faTrashAlt } from '@fortawesome/free-regular-svg-icons';
import { faMinus } from '@fortawesome/free-solid-svg-icons';
import {
    Button,
    ConfirmationPopoverButton,
    EditButton,
    IconButton,
    Loader,
    type CustomIconButtonProps,
} from '@consus/react-ui';
import { cx } from './layout.utils';

export interface ActionsPanelProps extends ComponentPropsWithoutRef<'span'> {
    detailsUrl: string;
    editUrl: string;
    confirmationMessage: string;
    onRemove: () => void | Promise<void>;
}

/** Una fila de acciones ver / editar / borrar de una entidad, con links del router. */
export const ActionsPanel = forwardRef<HTMLSpanElement, ActionsPanelProps>(function ActionsPanel(
    { detailsUrl, editUrl, confirmationMessage, onRemove, className = '', ...props },
    ref,
) {
    return (
        <span ref={ref} className={cx('consus-actions-panel-container', className)} {...props}>
            <Link to={detailsUrl}>
                <IconButton title="Ver detalle" intent="neutral" icon={faEye} variant="tertiary"/>
            </Link>
            <Link to={editUrl}>
                <IconButton title="Editar" intent="warning" icon={faEdit} variant="tertiary"/>
            </Link>
            <ConfirmationPopoverButton message={confirmationMessage} onAccept={onRemove}>
                {({ onClick }) => (
                    <IconButton icon={faTrashAlt} onClick={onClick} variant="tertiary" intent="danger"/>
                )}
            </ConfirmationPopoverButton>
        </span>
    );
});

export interface CardFooterProps extends ComponentPropsWithoutRef<'div'> {
    editLink: string;
    editTitle: string;
    removeTitle: string;
    confirmationRemoveMessage: string;
    onClickRemove: () => void | Promise<void>;
    onActionClick?: () => void | Promise<void>;
    actionText?: string;
    showRemoveButton?: boolean;
    showEditButton?: boolean;
    showActionButton?: boolean;
    children?: ReactNode;
}

export const CardFooter = ({
    onActionClick,
    actionText,
    editLink,
    editTitle,
    removeTitle,
    onClickRemove,
    confirmationRemoveMessage,
    showActionButton = false,
    showRemoveButton = true,
    showEditButton = true,
    className = '',
    children,
    ...props
}: CardFooterProps) => {
    const [loading, setLoading] = useState(false);

    const handleActionClick = async () => {
        setLoading(true);
        await onActionClick?.();
        setLoading(false);
    };

    return (
        <div className={cx('consus-card-footer-container', className)} {...props}>
            {showActionButton && !!onActionClick &&
                (loading ? <Loader/> : <Button onClick={handleActionClick}>{actionText}</Button>)}
            <div className="consus-card-footer-buttons-container">
                {children}
                {showEditButton && (
                    <Link to={editLink}>
                        <EditButton circle title={editTitle} variant="secondary"/>
                    </Link>
                )}
                {showRemoveButton && (
                    <ConfirmationPopoverButton message={confirmationRemoveMessage}
                                               onAccept={() => onClickRemove()}
                                               className="confirmation-popover">
                        {({ onClick }) => (
                            <IconButton circle intent="danger" icon={faTrashAlt} onClick={onClick}
                                        variant="secondary" title={removeTitle} className="remove-button"/>
                        )}
                    </ConfirmationPopoverButton>
                )}
            </div>
        </div>
    );
};

/** Un `IconButton` con el icono de menos, en el color de error. */
export const SubstractButton = ({ children, className = '', ...props }: CustomIconButtonProps) => (
    <IconButton icon={faMinus} intent="danger" className={className} {...props}>
        {children}
    </IconButton>
);
