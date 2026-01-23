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

    // Gradient
    gradient?: ResponsiveProp<'to-t' | 'to-b' | 'to-r' | 'to-l' | 'to-tr' | 'to-tl' | 'to-br' | 'to-bl' | 'none'>;
    gradientFrom?: ResponsiveProp<string>;
    gradientTo?: ResponsiveProp<string>;
    gradientVia?: ResponsiveProp<string>;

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

const gradientMap = (v: string) => v === 'none' ? '' : `bg-gradient-${v}`;
const gradientFromMap = (v: string) => v.startsWith('#') ? `from-[${v}]` : `from-${v}`;
const gradientToMap = (v: string) => v.startsWith('#') ? `to-[${v}]` : `to-${v}`;
const gradientViaMap = (v: string) => v.startsWith('#') ? `via-[${v}]` : `via-${v}`;

// --- COMPONENT ---
export const Text = React.forwardRef<HTMLParagraphElement, PropsWithChildren<TextProps>>(
    ({
        as = 'p',
        className,
        size, weight, align, color, family, leading, tracking, decoration, transform,
        gradient, gradientFrom, gradientTo, gradientVia,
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

            // Gradient
            mapResponsive(gradient, gradientMap),
            mapResponsive(gradientFrom, gradientFromMap),
            mapResponsive(gradientTo, gradientToMap),
            mapResponsive(gradientVia, gradientViaMap),
            gradient && 'bg-clip-text text-transparent',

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
