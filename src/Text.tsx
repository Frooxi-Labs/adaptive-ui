import React, { PropsWithChildren } from 'react';
import { cn, mapResponsive, ResponsiveProp } from './system';
import { Box, BoxProps } from './Box';

// --- TYPES ---
export interface TextProps extends Omit<BoxProps, 'color'> {
    // Typography
    size?: ResponsiveProp<'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl'>;
    weight?: ResponsiveProp<'thin' | 'extralight' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black'>;
    align?: ResponsiveProp<'left' | 'center' | 'right' | 'justify' | 'start' | 'end'>;
    color?: ResponsiveProp<string>; // text-color
    family?: ResponsiveProp<'sans' | 'serif' | 'mono' | 'antonio' | 'inter'>;
    leading?: ResponsiveProp<'none' | 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose'>;
    tracking?: ResponsiveProp<'tighter' | 'tight' | 'normal' | 'wide' | 'wider' | 'widest'>;
    decoration?: ResponsiveProp<'underline' | 'overline' | 'line-through' | 'no-underline'>;
    transform?: ResponsiveProp<'uppercase' | 'lowercase' | 'capitalize' | 'normal-case'>;

    // Line Clamp
    truncate?: boolean;
    lineClamp?: ResponsiveProp<1 | 2 | 3 | 4 | 5 | 6 | 'none'>;
}

// --- MAPPERS ---
const sizeMap = (v: string) => `text-${v}`;
const weightMap = (v: string) => `font-${v}`;
const alignMap = (v: string) => `text-${v}`;
const colorMap = (v: string) => `text-${v}`;
const familyMap = (v: string) => `font-${v}`;
const leadingMap = (v: string) => `leading-${v}`;
const trackingMap = (v: string) => `tracking-${v}`;
const decorationMap = (v: string) => `${v}`;
const transformMap = (v: string) => `${v}`;
const lineClampMap = (v: string | number) => v === 'none' ? 'line-clamp-none' : `line-clamp-${v}`;

// --- COMPONENT ---
export const Text = React.forwardRef<HTMLParagraphElement, PropsWithChildren<TextProps>>(
    ({
        as = 'p',
        className,
        size, weight, align, color, family, leading, tracking, decoration, transform,
        truncate, lineClamp,
        children,
        ...props
    }, ref) => {

        const responsiveClasses = cn(
            mapResponsive(size, sizeMap),
            mapResponsive(weight, weightMap),
            mapResponsive(align, alignMap),
            mapResponsive(color, colorMap),
            mapResponsive(family, familyMap),
            mapResponsive(leading, leadingMap),
            mapResponsive(tracking, trackingMap),
            mapResponsive(decoration, decorationMap),
            mapResponsive(transform, transformMap),
            mapResponsive(lineClamp, lineClampMap),
            truncate && 'truncate'
        );

        return (
            <Box
                as={as}
                // @ts-ignore - Ref type mismatch between Div and Paragraph is largely irrelevant for Box
                ref={ref}
                className={cn(responsiveClasses, className)}
                {...props}
            >
                {children}
            </Box>
        );
    }
);

Text.displayName = "Text";
