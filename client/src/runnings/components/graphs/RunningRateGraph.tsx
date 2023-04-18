/** @jsxImportSource @emotion/react */
import {dynamicSort} from '@consus/js-utils';
import {Running} from '../../running.interface';
import dateFormat from "dateformat";
import {RunningUtils} from "../../running.utils";
import {RunningGraph} from "./RunningGraph";

interface Props {
    runnings: Running[];
}

const parseRatesForGraph = (runnings: Running[]) => {
    const sortedRates = [...runnings];
    sortedRates.sort(dynamicSort('date'));
    return sortedRates.map((r, i) => ({
        date: dateFormat(new Date(r.date), "dd/mm/yyyy"),
        rate: r.rate,
        amt: i,
    }))
}

export const RunningRateGraph = ({runnings}: Props) => {
    const rates = runnings.map(r => r.rate);

    return (<RunningGraph values={rates}
                          data={parseRatesForGraph(runnings)}
                          valueKey={'rate'}
                          valueDisplayFunc={RunningUtils.secondsToRate}
                          valueLabel={'Velocidad media'}
    />);
};
