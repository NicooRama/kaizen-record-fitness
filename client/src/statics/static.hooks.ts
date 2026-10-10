import {useMemo} from "react";
import {useQuery} from "@tanstack/react-query";
import {StaticService} from "./static.service";
import {Static} from "./static.interface";
import {StaticTypeAccessors} from "./static.enums";
import {byAccessor, byOrderAndName} from "./static.utils";

export const staticsQueryKey = 'statics';

export interface Statics {
    modalities: Static[];
    groups: Static[];
    actions: Static[];
    equipments: Static[];
    muscles: Static[];
    secondaryMuscles: Static[];
    plans: Static[];
}

const ofType = (data: Static[], accessor: StaticTypeAccessors) => data.filter(byAccessor(accessor)).sort(byOrderAndName);

/** Todos los estáticos, agrupados por tipo. Se piden una sola vez por sesión. */
export const useStatics = (): [Statics, boolean] => {
    const {data, isPending} = useQuery({
        queryKey: [staticsQueryKey],
        queryFn: () => StaticService.all(),
    });

    const statics = useMemo(() => {
        const values = data || [];
        return {
            modalities: ofType(values, StaticTypeAccessors.modality),
            groups: ofType(values, StaticTypeAccessors.group),
            actions: ofType(values, StaticTypeAccessors.action),
            equipments: ofType(values, StaticTypeAccessors.equipment),
            muscles: ofType(values, StaticTypeAccessors.muscle),
            secondaryMuscles: ofType(values, StaticTypeAccessors.secondaryMuscle),
            plans: ofType(values, StaticTypeAccessors.plan),
        };
    }, [data]);

    return [statics, isPending];
}
