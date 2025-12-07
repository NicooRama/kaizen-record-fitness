import {useMemo} from "react";

export const useGridData = ({
    items, loading
                            }) => {
    const isEmpty = useMemo(() => {
        return !loading && items.length === 0
    }, [items, loading])

    return {
        isEmpty
    }

}
