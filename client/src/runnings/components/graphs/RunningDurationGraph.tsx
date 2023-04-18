/** @jsxImportSource @emotion/react */
import {dynamicSort} from '@consus/js-utils';
import {Running} from '../../running.interface';
import dateFormat from "dateformat";
import {RunningUtils} from "../../running.utils";
import {RunningGraph} from "./RunningGraph";

interface Props {
    runnings: Running[];
}

const parseDurationsForGraph = (runnings: Running[]) => {
    const sortedDurations = [...runnings];
    sortedDurations.sort(dynamicSort('date'));
    return sortedDurations.map((r, i) => ({
        date: dateFormat(new Date(r.date), "dd/mm/yyyy"),
        duration: r.duration,
        amt: i,
    }))
}

export const RunningDurationGraph = ({runnings}: Props) => {
    const durations = runnings.map(r => r.duration);

    return (<RunningGraph values={durations}
                          data={parseDurationsForGraph(runnings)}
                          valueKey={'duration'}
                          valueDisplayFunc={RunningUtils.secondsToDuration}
                          valueLabel={'Duración'}
    />);
};
