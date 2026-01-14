import React, { PropsWithChildren } from 'react';
import { Box, BoxProps } from './Box';
import { Flex } from './Flex';
import { cn, mapResponsive, ResponsiveProp } from './system';

// ============================================
// HIDE - Conditionally hide content at breakpoints
// ============================================
export interface HideProps extends BoxProps {
    below?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    above?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const hideClasses = {
    below: {
        sm: 'hidden sm:block',
        md: 'hidden md:block',
        lg: 'hidden lg:block',
        xl: 'hidden xl:block',
        '2xl': 'hidden 2xl:block',
    },
    above: {
        sm: 'sm:hidden',
        md: 'md:hidden',
        lg: 'lg:hidden',
        xl: 'xl:hidden',
        '2xl': '2xl:hidden',
    }
};

export const Hide = React.forwardRef<HTMLDivElement, PropsWithChildren<HideProps>>(
    ({ below, above, className, children, ...props }, ref) => {
        const hideClass = below ? hideClasses.below[below] : above ? hideClasses.above[above] : '';

        return (
            <Box ref={ref} className={cn(hideClass, className)} {...props}>
                {children}
            </Box>
        );
    }
);
Hide.displayName = "Hide";

// ============================================
// SHOW - Conditionally show content at breakpoints
// ============================================
export interface ShowProps extends BoxProps {
    above?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    below?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const showClasses = {
    above: {
        sm: 'hidden sm:block',
        md: 'hidden md:block',
        lg: 'hidden lg:block',
        xl: 'hidden xl:block',
        '2xl': 'hidden 2xl:block',
    },
    below: {
        sm: 'sm:hidden',
        md: 'md:hidden',
        lg: 'lg:hidden',
        xl: 'xl:hidden',
        '2xl': '2xl:hidden',
    }
};

export const Show = React.forwardRef<HTMLDivElement, PropsWithChildren<ShowProps>>(
    ({ above, below, className, children, ...props }, ref) => {
        const showClass = above ? showClasses.above[above] : below ? showClasses.below[below] : '';

        return (
            <Box ref={ref} className={cn(showClass, className)} {...props}>
                {children}
            </Box>
        );
    }
);
Show.displayName = "Show";

// ============================================
// CENTER - Quick flexbox centering
// ============================================
export interface CenterProps extends BoxProps { }

export const Center = React.forwardRef<HTMLDivElement, PropsWithChildren<CenterProps>>(
    ({ className, children, ...props }, ref) => {
        return (
            <Flex ref={ref} align="center" justify="center" className={className} {...props}>
                {children}
            </Flex>
        );
    }
);
Center.displayName = "Center";

// ============================================
// SPACER - Flex spacer (takes remaining space)
// ============================================
export interface SpacerProps extends BoxProps { }

export const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
    ({ className, ...props }, ref) => {
        return (
            <Box ref={ref} flex="1" className={cn('self-stretch', className)} {...props} />
        );
    }
);
Spacer.displayName = "Spacer";

// ============================================
// DIVIDER - Horizontal/Vertical line separator
// ============================================
export interface DividerProps extends BoxProps {
    orientation?: 'horizontal' | 'vertical';
    variant?: 'solid' | 'dashed' | 'dotted';
}

export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
    ({ orientation = 'horizontal', variant = 'solid', className, ...props }, ref) => {
        const orientationClasses = orientation === 'horizontal'
            ? 'w-full h-px'
            : 'h-full w-px self-stretch';

        const variantClasses = {
            solid: 'border-solid',
            dashed: 'border-dashed',
            dotted: 'border-dotted'
        };

        return (
            <Box
                ref={ref}
                bg="gray-200"
                className={cn(orientationClasses, variantClasses[variant], className)}
                {...props}
            />
        );
    }
);
Divider.displayName = "Divider";

// ============================================
// VISUALLY HIDDEN - Screen reader only content
// ============================================
export interface VisuallyHiddenProps extends BoxProps { }

export const VisuallyHidden = React.forwardRef<HTMLDivElement, PropsWithChildren<VisuallyHiddenProps>>(
    ({ className, children, ...props }, ref) => {
        return (
            <Box
                ref={ref}
                className={cn('sr-only', className)}
                {...props}
            >
                {children}
            </Box>
        );
    }
);
VisuallyHidden.displayName = "VisuallyHidden";

// ============================================
// ASPECT RATIO - Fixed aspect ratio container
// ============================================
export interface AspectRatioProps extends BoxProps {
    ratio?: number | '16/9' | '4/3' | '1/1' | '21/9';
}

export const AspectRatio = React.forwardRef<HTMLDivElement, PropsWithChildren<AspectRatioProps>>(
    ({ ratio = '16/9', className, children, ...props }, ref) => {
        const ratioClass = typeof ratio === 'number'
            ? `aspect-[${ratio}]`
            : ratio === '1/1' ? 'aspect-square'
                : ratio === '16/9' ? 'aspect-video'
                    : `aspect-[${ratio.replace('/', '/')}]`;

        return (
            <Box
                ref={ref}
                position="relative"
                className={cn(ratioClass, className)}
                {...props}
            >
                {children}
            </Box>
        );
    }
);
AspectRatio.displayName = "AspectRatio";

// ============================================
// CONTAINER - Max-width centered container
// ============================================
export interface ContainerProps extends BoxProps {
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full' | 'prose';
    centerContent?: boolean;
}

export const Container = React.forwardRef<HTMLDivElement, PropsWithChildren<ContainerProps>>(
    ({ maxWidth = '7xl', centerContent, className, children, ...props }, ref) => {
        return (
            <Box
                ref={ref}
                w="full"
                maxW={maxWidth}
                mx="auto"
                px={['4', '6', '8']}
                className={cn(centerContent && 'flex flex-col items-center', className)}
                {...props}
            >
                {children}
            </Box>
        );
    }
);
Container.displayName = "Container";
