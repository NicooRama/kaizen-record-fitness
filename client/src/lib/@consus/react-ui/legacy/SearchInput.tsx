import { useEffect, useState, type ChangeEvent } from 'react';
import { faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';
import { fontAwesomeToIcon, Icon, Input, type InputProps } from '@consus/react-ui';

const SearchIcon = () => (
    <Icon icon={fontAwesomeToIcon(faSearch)} intent="neutral" className="cursor-pointer" aria-hidden="true"/>
);

export interface SearchInputProps
    extends Omit<InputProps, 'onChange' | 'leftIcon' | 'rightIcon' | 'value' | 'defaultValue'> {
    initialValue?: string;
    onValueChange: (value: string) => void;
    showSearchIcon?: boolean;
}

export const SearchInput = ({
    showSearchIcon = true,
    initialValue = '',
    onValueChange,
    ...props
}: SearchInputProps) => {
    const [searchText, setSearchText] = useState(initialValue);

    useEffect(() => {
        onValueChange(searchText);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchText]);

    return (
        <Input
            {...props}
            value={searchText}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchText(e.target.value)}
            leftIcon={showSearchIcon ? <SearchIcon/> : undefined}
            rightIcon={
                searchText ? (
                    <button type="button"
                            aria-label="Limpiar búsqueda"
                            onClick={() => setSearchText('')}
                            className="relative flex cursor-pointer items-center justify-center text-fg-muted enabled:hover:text-fg touch-target">
                        <Icon icon={fontAwesomeToIcon(faTimes)} intent="neutral" aria-hidden="true"/>
                    </button>
                ) : undefined
            }
        />
    );
};
