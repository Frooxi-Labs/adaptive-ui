import React from 'react';
import { cn, mapResponsive, ResponsiveProp } from './system';
import { Box, BoxProps } from './Box';

export interface FlexProps extends BoxProps {
    direction?: ResponsiveProp<'row' | 'column' | 'row-reverse' | 'col-reverse'>;
    align?: ResponsiveProp<'start' | 'center' | 'end' | 'stretch' | 'baseline'>;
    justify?: ResponsiveProp<'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'>;
    gap?: ResponsiveProp<string>;
    gapX?: ResponsiveProp<string>;
    gapY?: ResponsiveProp<string>;
    wrap?: ResponsiveProp<'wrap' | 'nowrap' | 'wrap-reverse'>;
}

const dirMap = (v: string) => {
    if (v === 'col-reverse') return 'flex-col-reverse';
    if (v === 'column') return 'flex-col';
    if (v === 'row-reverse') return 'flex-row-reverse';
    return 'flex-row';
};

const alignMap = (v: string) => `items-${v}`;
const justifyMap = (v: string) => `justify-${v}`;
const gapMap = (v: string) => `gap-${v}`;
const gapXMap = (v: string) => `gap-x-${v}`;
const gapYMap = (v: string) => `gap-y-${v}`;
const wrapMap = (v: string) => `flex-${v}`;

export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
    ({ direction = 'row', align, justify, gap, gapX, gapY, wrap, className, ...props }, ref) => {
        return (
            <Box
                ref={ref}
                className={cn(
                    'flex',
                    mapResponsive(direction, dirMap),
                    mapResponsive(align, alignMap),
                    mapResponsive(justify, justifyMap),
                    mapResponsive(gap, gapMap),
                    mapResponsive(gapX, gapXMap),
                    mapResponsive(gapY, gapYMap),
                    mapResponsive(wrap, wrapMap),
                    className
                )}
                {...props}
            />
        );
    }
);
Flex.displayName = "Flex";

// Alias for Stack (vertical flex)
export const Stack = React.forwardRef<HTMLDivElement, FlexProps>(
    (props, ref) => <Flex ref={ref} direction="column" {...props} />
);
Stack.displayName = "Stack";

// HStack - Horizontal Stack
export const HStack = React.forwardRef<HTMLDivElement, FlexProps>(
    (props, ref) => <Flex ref={ref} direction="row" {...props} />
);
HStack.displayName = "HStack";

// VStack - Vertical Stack
export const VStack = React.forwardRef<HTMLDivElement, FlexProps>(
    (props, ref) => <Flex ref={ref} direction="column" {...props} />
);
VStack.displayName = "VStack";
