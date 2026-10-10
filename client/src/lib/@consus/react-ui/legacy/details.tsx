import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { ButtonsPanel, ButtonsPanelSkeleton, SkeletonText, Text } from '@consus/react-ui';
import { cx } from './layout.utils';

const HeaderContainer = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
    function HeaderContainer({ className = '', ...props }, ref) {
        return <div ref={ref} className={cx('grid grid-cols-[1fr_auto] items-center gap-2', className)} {...props}/>;
    },
);

const TitleContainer = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
    function TitleContainer({ className = '', ...props }, ref) {
        return <div ref={ref} className={cx('flex items-center gap-0.5', className)} {...props}/>;
    },
);

export interface DetailsHeaderProps extends ComponentPropsWithoutRef<'div'> {
    editLink: string;
    confirmationText: string;
    detailsLink?: string;
    showRemove: boolean;
    onRemoveConfirmation: () => void | Promise<void>;
    children?: ReactNode;
}

export const DetailsHeader = forwardRef<HTMLDivElement, DetailsHeaderProps>(function DetailsHeader(
    { editLink, confirmationText, detailsLink, onRemoveConfirmation, showRemove, children, ...props },
    ref,
) {
    return (
        <HeaderContainer ref={ref} {...props}>
            {children}
            <ButtonsPanel detailsLink={detailsLink}
                          showDetails={!!detailsLink}
                          editLink={editLink}
                          confirmationText={confirmationText}
                          onRemoveConfirmation={onRemoveConfirmation}
                          showRemove={showRemove}/>
        </HeaderContainer>
    );
});

export interface DetailsHeaderSkeletonProps extends ComponentPropsWithoutRef<'div'> {
    showDetails?: boolean;
    showEdit?: boolean;
    showRemove?: boolean;
    children?: ReactNode;
}

export const DetailsHeaderSkeleton = ({
    showDetails = false,
    showEdit = false,
    showRemove = false,
    children,
    ...props
}: DetailsHeaderSkeletonProps) => (
    <HeaderContainer {...props}>
        {children}
        <ButtonsPanelSkeleton showDetails={showDetails} showEdit={showEdit} showRemove={showRemove}/>
    </HeaderContainer>
);

export interface DetailsTitleHeaderProps extends ComponentPropsWithoutRef<'div'> {
    title: string;
    subTitle?: string;
}

export const DetailsTitleHeader = forwardRef<HTMLDivElement, DetailsTitleHeaderProps>(
    function DetailsTitleHeader({ title, subTitle, ...props }, ref) {
        return (
            <TitleContainer ref={ref} {...props}>
                <Text size="md" weight="semiBold">{title}</Text>
                {subTitle && (
                    <Text size="sm" color="fade" data-testid="details-title-subtitle">
                        ({subTitle})
                    </Text>
                )}
            </TitleContainer>
        );
    },
);

export interface DetailsTitleHeaderSkeletonProps extends ComponentPropsWithoutRef<'div'> {
    titleWidth?: string | number;
    subTitleWidth?: string | number;
}

export const DetailsTitleHeaderSkeleton = ({
    titleWidth = 150,
    subTitleWidth = 50,
    ...props
}: DetailsTitleHeaderSkeletonProps) => (
    <TitleContainer {...props}>
        <SkeletonText width={titleWidth}/>
        <SkeletonText width={subTitleWidth}/>
    </TitleContainer>
);
