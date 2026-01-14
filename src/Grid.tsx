import React, { PropsWithChildren } from 'react';
import { cn, mapResponsive, ResponsiveProp } from './system';
import { Box, BoxProps } from './Box';

export interface GridProps extends Omit<BoxProps, 'content'> {
    columns?: ResponsiveProp<number | string>;
    rows?: ResponsiveProp<number | string>;
    // templateColumns/Rows removed as they require arbitrary value support not yet implemented
    gap?: ResponsiveProp<string>;
    gapX?: ResponsiveProp<string>;
    gapY?: ResponsiveProp<string>;

    // Alignment
    justify?: ResponsiveProp<'start' | 'end' | 'center' | 'stretch'>;
    items?: ResponsiveProp<'start' | 'end' | 'center' | 'baseline' | 'stretch'>;
    content?: ResponsiveProp<'start' | 'end' | 'center' | 'between' | 'around' | 'evenly' | 'stretch'>;
    placeItems?: ResponsiveProp<'start' | 'end' | 'center' | 'stretch'>;
    placeContent?: ResponsiveProp<'start' | 'end' | 'center' | 'between' | 'around' | 'evenly' | 'stretch'>;

    // Auto flow
    autoRows?: ResponsiveProp<string>;
    autoCols?: ResponsiveProp<string>;
    autoFlow?: ResponsiveProp<'row' | 'col' | 'dense' | 'row-dense' | 'col-dense'>;
}

const colsMap = (v: number | string) => `grid-cols-${v}`;
const rowsMap = (v: number | string) => `grid-rows-${v}`;
const gapMap = (v: string) => `gap-${v}`;
const gapXMap = (v: string) => `gap-x-${v}`;
const gapYMap = (v: string) => `gap-y-${v}`;
const justifyMap = (v: string) => `justify-items-${v}`;
const itemsMap = (v: string) => `items-${v}`;
const contentMap = (v: string) => `content-${v}`;
const placeItemsMap = (v: string) => `place-items-${v}`;
const placeContentMap = (v: string) => `place-content-${v}`;
const autoRowsMap = (v: string) => `auto-rows-${v}`;
const autoColsMap = (v: string) => `auto-cols-${v}`;
const autoFlowMap = (v: string) => `grid-flow-${v}`;

export const Grid = React.forwardRef<HTMLDivElement, PropsWithChildren<GridProps>>(
    ({
        columns, rows,
        gap, gapX, gapY,
        justify, items, content, placeItems, placeContent,
        autoRows, autoCols, autoFlow,
        display, // Accept display prop to allow responsive overriding
        className,
        children,
        ...props
    }, ref) => {

        // Default display to 'grid' only if not provided
        const effectiveDisplay = display ?? 'grid';

        return (
            <Box
                ref={ref}
                display={effectiveDisplay}
                className={cn(
                    mapResponsive(columns, colsMap),
                    mapResponsive(rows, rowsMap),
                    mapResponsive(gap, gapMap),
                    mapResponsive(gapX, gapXMap),
                    mapResponsive(gapY, gapYMap),
                    mapResponsive(justify, justifyMap),
                    mapResponsive(items, itemsMap),
                    mapResponsive(content, contentMap),
                    mapResponsive(placeItems, placeItemsMap),
                    mapResponsive(placeContent, placeContentMap),
                    mapResponsive(autoRows, autoRowsMap),
                    mapResponsive(autoCols, autoColsMap),
                    mapResponsive(autoFlow, autoFlowMap),
                    className
                )}
                {...props}
            >
                {children}
            </Box>
        );
    }
);
Grid.displayName = "Grid";

// GridItem for children with span controls
export interface GridItemProps extends BoxProps {
    colSpan?: ResponsiveProp<number | 'full'>;
    rowSpan?: ResponsiveProp<number>;
    colStart?: ResponsiveProp<number | 'auto'>;
    colEnd?: ResponsiveProp<number | 'auto'>;
    rowStart?: ResponsiveProp<number | 'auto'>;
    rowEnd?: ResponsiveProp<number | 'auto'>;
    placeSelf?: ResponsiveProp<'auto' | 'start' | 'end' | 'center' | 'stretch'>;
}

const colSpanMap = (v: number | string) => v === 'full' ? 'col-span-full' : `col-span-${v}`;
const rowSpanMap = (v: number | string) => `row-span-${v}`;
const colStartMap = (v: number | string) => v === 'auto' ? 'col-start-auto' : `col-start-${v}`;
const colEndMap = (v: number | string) => v === 'auto' ? 'col-end-auto' : `col-end-${v}`;
const rowStartMap = (v: number | string) => v === 'auto' ? 'row-start-auto' : `row-start-${v}`;
const rowEndMap = (v: number | string) => v === 'auto' ? 'row-end-auto' : `row-end-${v}`;
const placeSelfMap = (v: string) => `place-self-${v}`;

export const GridItem = React.forwardRef<HTMLDivElement, PropsWithChildren<GridItemProps>>(
    ({
        colSpan, rowSpan,
        colStart, colEnd, rowStart, rowEnd,
        placeSelf,
        className,
        children,
        ...props
    }, ref) => {
        return (
            <Box
                ref={ref}
                className={cn(
                    mapResponsive(colSpan, colSpanMap),
                    mapResponsive(rowSpan, rowSpanMap),
                    mapResponsive(colStart, colStartMap),
                    mapResponsive(colEnd, colEndMap),
                    mapResponsive(rowStart, rowStartMap),
                    mapResponsive(rowEnd, rowEndMap),
                    mapResponsive(placeSelf, placeSelfMap),
                    className
                )}
                {...props}
            >
                {children}
            </Box>
        );
    }
);
GridItem.displayName = "GridItem";
