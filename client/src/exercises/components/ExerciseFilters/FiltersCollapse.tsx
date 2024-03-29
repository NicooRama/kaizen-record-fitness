import {Collapse} from "@consus/react-ui";

export const FiltersCollapse = ({title, children, initialOpen = false}: any) => (
    <Collapse title={title} titleProps={{size: 'xs', weight: 'semiBold'} as any} initialOpen={initialOpen}>
        {children}
    </Collapse>
)
