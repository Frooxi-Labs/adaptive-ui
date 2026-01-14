import React from 'react';
import { cn, mapResponsive, ResponsiveProp } from './system';
import { Box, BoxProps } from './Box';

export interface SectionProps extends BoxProps {
    fluid?: boolean;
    maxWidth?: ResponsiveProp<'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full'>;
}

const maxWMap = (v: string) => `max-w-${v}`;

export const Section = React.forwardRef<HTMLDivElement, SectionProps>(
    ({ fluid = false, maxWidth = '7xl', className, children, ...props }, ref) => {
        return (
            <Box
                as="section"
                ref={ref}
                className={cn(
                    'w-full px-4 mx-auto', // Default behavior: centered with padding
                    !fluid && mapResponsive(maxWidth, maxWMap),
                    className
                )}
                {...props}
            >
                {children}
            </Box>
        );
    }
);
Section.displayName = "Section";
