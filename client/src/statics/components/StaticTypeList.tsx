import {useState} from "react";
import clsx from "clsx";
import {SearchField, Text} from "@consus/react-ui";
import {StaticType} from "../static.interface";
import {matchesTypeSearch} from "../staticAdmin.utils";

interface Props {
    types: StaticType[];
    counts: Record<string, number>;
    selected?: string;
    onSelect: (accessor: string) => void;
}

/** La lista compacta de tipos (escritorio, diseño 1a): nombre, `accessor` y cuántos valores tiene. Sin paginación. */
export const StaticTypeList = ({types, counts, selected, onSelect}: Props) => {
    const [search, setSearch] = useState('');
    const visible = types.filter(type => matchesTypeSearch(type, search));

    return (
        <div className={'flex w-[300px] flex-none flex-col gap-md'}>
            <SearchField value={search} onChange={setSearch} placeholder={'Buscar tipo'} aria-label={'Buscar tipo'} width={'100%'}/>
            <nav aria-label={'Tipos de estáticos'} className={'flex flex-col gap-[2px] rounded-xl border border-line-muted bg-surface p-sm'}>
                {visible.map(type => {
                    const active = type.accessor === selected;
                    return (
                        <button key={type.accessor} type={'button'} aria-current={active ? 'true' : undefined} onClick={() => onSelect(type.accessor)}
                                className={clsx('flex cursor-pointer items-center gap-md rounded-md border-0 px-md py-sm text-left',
                                    active ? 'bg-brand-soft' : 'bg-transparent hover:bg-surface-sunken')}>
                            <span className={'flex min-w-0 flex-1 flex-col gap-[2px]'}>
                                <Text tag={'span'} size={'sm'} weight={active ? 'bold' : 'regular'} className={active ? 'text-brand-fg' : undefined}>{type.name}</Text>
                                <Text tag={'span'} size={'xxs'} color={'subtle'} className={'font-mono'}>{type.accessor}</Text>
                            </span>
                            <Text tag={'span'} size={'xs'} color={'muted'} className={'flex-none tabular-nums'}>{counts[type.accessor] || 0}</Text>
                        </button>
                    );
                })}
                {visible.length === 0 && <Text size={'xs'} color={'muted'} className={'p-md'}>Ningún tipo coincide.</Text>}
            </nav>
        </div>
    );
};
