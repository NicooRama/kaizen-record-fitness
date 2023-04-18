import moment from "moment";

export const RunningUtils = {
    secondsToDuration: (duration: number) => moment.utc(duration * 1000).format('HH:mm:ss'),
    secondsToRate: (rate: number) => moment.utc(rate * 1000).format('mm\'ss"'),
}
