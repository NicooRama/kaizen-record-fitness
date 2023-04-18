/** @jsxImportSource @emotion/react */
import {dynamicSort} from '@consus/js-utils';
import {Running} from '../../running.interface';
import dateFormat from "dateformat";
import {RunningGraph} from "./RunningGraph";

interface Props {
    runnings: Running[];
}

const parseDistancesForGraph = (runnings: Running[]) => {
    const sortedDistance = [...runnings];
    sortedDistance.sort(dynamicSort('date'));
    return sortedDistance.map((r, i) => ({
        date: dateFormat(new Date(r.date), "dd/mm/yyyy"),
        distance: r.distance,
        amt: i,
    }))
}

export const RunningDistanceGraph = ({runnings}: Props) => {
    const rates = runnings.map(r => r.distance);

    return (<RunningGraph values={rates}
                          data={parseDistancesForGraph(runnings)}
                          valueKey={'distance'}
                          valueDisplayFunc={(distance: any) => `${distance} kms`}
                          valueLabel={'Distancia'}
    />);
};
