import React, { PropsWithChildren } from 'react';
import { cn, mapResponsive, ResponsiveProp } from './system';

// Omit native props that conflict with our responsive prop types
type OmittedNativeProps = 'color' | 'translate' | 'content';

// --- TYPES ---
export interface BoxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, OmittedNativeProps> {
    as?: React.ElementType;

    // Layout - Dimensions
    w?: ResponsiveProp<string>;
    h?: ResponsiveProp<string>;
    width?: ResponsiveProp<string>;
    height?: ResponsiveProp<string>;
    minW?: ResponsiveProp<string>;
    maxW?: ResponsiveProp<string>;
    minH?: ResponsiveProp<string>;
    maxH?: ResponsiveProp<string>;
    size?: ResponsiveProp<string>; // Sets both w and h

    // Spacing - Margin
    m?: ResponsiveProp<string>;
    mt?: ResponsiveProp<string>;
    mb?: ResponsiveProp<string>;
    ml?: ResponsiveProp<string>;
    mr?: ResponsiveProp<string>;
    mx?: ResponsiveProp<string>;
    my?: ResponsiveProp<string>;

    // Spacing - Padding
    p?: ResponsiveProp<string>;
    pt?: ResponsiveProp<string>;
    pb?: ResponsiveProp<string>;
    pl?: ResponsiveProp<string>;
    pr?: ResponsiveProp<string>;
    px?: ResponsiveProp<string>;
    py?: ResponsiveProp<string>;

    // Background
    bg?: ResponsiveProp<string>;

    // Border
    radius?: ResponsiveProp<string>;
    border?: ResponsiveProp<string>;
    borderT?: ResponsiveProp<string>;
    borderR?: ResponsiveProp<string>;
    borderB?: ResponsiveProp<string>;
    borderL?: ResponsiveProp<string>;
    borderX?: ResponsiveProp<string>;
    borderY?: ResponsiveProp<string>;
    borderColor?: ResponsiveProp<string>;
    borderStyle?: ResponsiveProp<'solid' | 'dashed' | 'dotted' | 'double' | 'none'>;

    // Effects
    shadow?: ResponsiveProp<string>;
    opacity?: ResponsiveProp<string>;
    ring?: ResponsiveProp<string>;
    ringColor?: ResponsiveProp<string>;

    // Text Color (for convenience)
    color?: ResponsiveProp<string>;

    // Flex Item
    grow?: ResponsiveProp<string>;
    shrink?: ResponsiveProp<string>;
    flex?: ResponsiveProp<'1' | 'auto' | 'initial' | 'none'>;
    order?: ResponsiveProp<string>;
    basis?: ResponsiveProp<string>;
    alignSelf?: ResponsiveProp<'auto' | 'start' | 'end' | 'center' | 'stretch' | 'baseline'>;

    // Display / Visibility
    display?: ResponsiveProp<'block' | 'inline-block' | 'inline' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid' | 'hidden' | 'none'>;
    d?: ResponsiveProp<'block' | 'inline-block' | 'inline' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid' | 'hidden' | 'none'>;
    visibility?: ResponsiveProp<'visible' | 'invisible' | 'collapse'>;

    // Positioning
    position?: ResponsiveProp<'static' | 'fixed' | 'absolute' | 'relative' | 'sticky'>;
    top?: ResponsiveProp<string>;
    bottom?: ResponsiveProp<string>;
    left?: ResponsiveProp<string>;
    right?: ResponsiveProp<string>;
    inset?: ResponsiveProp<string>;
    insetX?: ResponsiveProp<string>;
    insetY?: ResponsiveProp<string>;
    zIndex?: ResponsiveProp<string>;

    // Overflow
    overflow?: ResponsiveProp<'auto' | 'hidden' | 'visible' | 'scroll' | 'clip'>;
    overflowX?: ResponsiveProp<'auto' | 'hidden' | 'visible' | 'scroll' | 'clip'>;
    overflowY?: ResponsiveProp<'auto' | 'hidden' | 'visible' | 'scroll' | 'clip'>;

    // Transforms
    scale?: ResponsiveProp<string>;
    scaleX?: ResponsiveProp<string>;
    scaleY?: ResponsiveProp<string>;
    rotate?: ResponsiveProp<string>;
    translateX?: ResponsiveProp<string>;
    translateY?: ResponsiveProp<string>;
    skewX?: ResponsiveProp<string>;
    skewY?: ResponsiveProp<string>;
    transformOrigin?: ResponsiveProp<string>;

    // Transitions
    transition?: ResponsiveProp<'none' | 'all' | 'colors' | 'opacity' | 'shadow' | 'transform'>;
    duration?: ResponsiveProp<string>;
    ease?: ResponsiveProp<'linear' | 'in' | 'out' | 'in-out'>;
    delay?: ResponsiveProp<string>;

    // Interactivity
    cursor?: ResponsiveProp<'auto' | 'default' | 'pointer' | 'wait' | 'text' | 'move' | 'help' | 'not-allowed' | 'none' | 'grab' | 'grabbing' | 'zoom-in' | 'zoom-out'>;
    pointerEvents?: ResponsiveProp<'none' | 'auto'>;
    userSelect?: ResponsiveProp<'none' | 'text' | 'all' | 'auto'>;
    touchAction?: ResponsiveProp<'auto' | 'none' | 'pan-x' | 'pan-y' | 'manipulation' | 'pinch-zoom'>;

    // Filters
    blur?: ResponsiveProp<string>;
    brightness?: ResponsiveProp<string>;
    contrast?: ResponsiveProp<string>;
    grayscale?: ResponsiveProp<string>;
    saturate?: ResponsiveProp<string>;
    backdropBlur?: ResponsiveProp<string>;

    // Object (for images)
    objectFit?: ResponsiveProp<'contain' | 'cover' | 'fill' | 'none' | 'scale-down'>;
    objectPosition?: ResponsiveProp<string>;

    // Aspect Ratio
    aspectRatio?: ResponsiveProp<'auto' | 'square' | 'video' | string>;
}

// --- MAPPERS ---
const widthMap = (v: string) => v === 'full' ? 'w-full' : v === 'screen' ? 'w-screen' : v === 'auto' ? 'w-auto' : v === 'fit' ? 'w-fit' : `w-${v}`;
const heightMap = (v: string) => v === 'full' ? 'h-full' : v === 'screen' ? 'h-screen' : v === 'auto' ? 'h-auto' : v === 'fit' ? 'h-fit' : `h-${v}`;
const minWMap = (v: string) => v === 'full' ? 'min-w-full' : v === '0' ? 'min-w-0' : `min-w-${v}`;
const maxWMap = (v: string) => v === 'full' ? 'max-w-full' : v === 'none' ? 'max-w-none' : `max-w-${v}`;
const minHMap = (v: string) => v === 'full' ? 'min-h-full' : v === 'screen' ? 'min-h-screen' : `min-h-${v}`;
const maxHMap = (v: string) => v === 'full' ? 'max-h-full' : v === 'screen' ? 'max-h-screen' : `max-h-${v}`;
const sizeMap = (v: string) => `w-${v} h-${v}`;

const mMap = (v: string) => v === 'auto' ? 'm-auto' : `m-${v}`;
const mtMap = (v: string) => v === 'auto' ? 'mt-auto' : `mt-${v}`;
const mbMap = (v: string) => v === 'auto' ? 'mb-auto' : `mb-${v}`;
const mlMap = (v: string) => v === 'auto' ? 'ml-auto' : `ml-${v}`;
const mrMap = (v: string) => v === 'auto' ? 'mr-auto' : `mr-${v}`;
const mxMap = (v: string) => v === 'auto' ? 'mx-auto' : `mx-${v}`;
const myMap = (v: string) => v === 'auto' ? 'my-auto' : `my-${v}`;

const pMap = (v: string) => `p-${v}`;
const ptMap = (v: string) => `pt-${v}`;
const pbMap = (v: string) => `pb-${v}`;
const plMap = (v: string) => `pl-${v}`;
const prMap = (v: string) => `pr-${v}`;
const pxMap = (v: string) => `px-${v}`;
const pyMap = (v: string) => `py-${v}`;

const bgMap = (v: string) => `bg-${v}`;
const colorMap = (v: string) => `text-${v}`;

const radiusMap = (v: string) => v === 'full' ? 'rounded-full' : v === 'none' ? 'rounded-none' : `rounded-${v}`;
const borderMap = (v: string) => v === '0' ? 'border-0' : v === '' ? 'border' : `border-${v}`;
const borderTMap = (v: string) => v === '0' ? 'border-t-0' : v === '' ? 'border-t' : `border-t-${v}`;
const borderRMap = (v: string) => v === '0' ? 'border-r-0' : v === '' ? 'border-r' : `border-r-${v}`;
const borderBMap = (v: string) => v === '0' ? 'border-b-0' : v === '' ? 'border-b' : `border-b-${v}`;
const borderLMap = (v: string) => v === '0' ? 'border-l-0' : v === '' ? 'border-l' : `border-l-${v}`;
const borderXMap = (v: string) => v === '0' ? 'border-x-0' : v === '' ? 'border-x' : `border-x-${v}`;
const borderYMap = (v: string) => v === '0' ? 'border-y-0' : v === '' ? 'border-y' : `border-y-${v}`;
const borderColorMap = (v: string) => `border-${v}`;
const borderStyleMap = (v: string) => `border-${v}`;

const shadowMap = (v: string) => v === 'none' ? 'shadow-none' : `shadow-${v}`;
const opacityMap = (v: string) => `opacity-${v}`;
const ringMap = (v: string) => v === '0' ? 'ring-0' : `ring-${v}`;
const ringColorMap = (v: string) => `ring-${v}`;

const growMap = (v: string) => v === '0' ? 'grow-0' : `grow-${v}`;
const shrinkMap = (v: string) => v === '0' ? 'shrink-0' : `shrink-${v}`;
const flexMap = (v: string) => `flex-${v}`;
const orderMap = (v: string) => v === 'first' ? 'order-first' : v === 'last' ? 'order-last' : v === 'none' ? 'order-none' : `order-${v}`;
const basisMap = (v: string) => v === 'auto' ? 'basis-auto' : v === 'full' ? 'basis-full' : `basis-${v}`;
const alignSelfMap = (v: string) => `self-${v}`;

const displayMap = (v: string) => v === 'none' || v === 'hidden' ? 'hidden' : v;
const visibilityMap = (v: string) => v;

const positionMap = (v: string) => v;
const topMap = (v: string) => `top-${v}`;
const bottomMap = (v: string) => `bottom-${v}`;
const leftMap = (v: string) => `left-${v}`;
const rightMap = (v: string) => `right-${v}`;
const insetMap = (v: string) => `inset-${v}`;
const insetXMap = (v: string) => `inset-x-${v}`;
const insetYMap = (v: string) => `inset-y-${v}`;
const zIndexMap = (v: string) => `z-${v}`;

const overflowMap = (v: string) => `overflow-${v}`;
const overflowXMap = (v: string) => `overflow-x-${v}`;
const overflowYMap = (v: string) => `overflow-y-${v}`;

const scaleMap = (v: string) => `scale-${v}`;
const scaleXMap = (v: string) => `scale-x-${v}`;
const scaleYMap = (v: string) => `scale-y-${v}`;
const rotateMap = (v: string) => `rotate-${v}`;
const translateXMap = (v: string) => `translate-x-${v}`;
const translateYMap = (v: string) => `translate-y-${v}`;
const skewXMap = (v: string) => `skew-x-${v}`;
const skewYMap = (v: string) => `skew-y-${v}`;
const transformOriginMap = (v: string) => `origin-${v}`;

const transitionMap = (v: string) => v === 'none' ? 'transition-none' : `transition-${v}`;
const durationMap = (v: string) => `duration-${v}`;
const easeMap = (v: string) => `ease-${v}`;
const delayMap = (v: string) => `delay-${v}`;

const cursorMap = (v: string) => `cursor-${v}`;
const pointerEventsMap = (v: string) => `pointer-events-${v}`;
const userSelectMap = (v: string) => `select-${v}`;
const touchActionMap = (v: string) => `touch-${v}`;

const blurMap = (v: string) => v === '' || v === 'default' ? 'blur' : v === 'none' ? 'blur-none' : `blur-${v}`;
const brightnessMap = (v: string) => `brightness-${v}`;
const contrastMap = (v: string) => `contrast-${v}`;
const grayscaleMap = (v: string) => v === '' || v === 'default' ? 'grayscale' : v === '0' ? 'grayscale-0' : `grayscale-${v}`;
const saturateMap = (v: string) => `saturate-${v}`;
const backdropBlurMap = (v: string) => v === '' || v === 'default' ? 'backdrop-blur' : v === 'none' ? 'backdrop-blur-none' : `backdrop-blur-${v}`;

const objectFitMap = (v: string) => `object-${v}`;
const objectPositionMap = (v: string) => `object-${v}`;

const aspectRatioMap = (v: string) => v === 'square' ? 'aspect-square' : v === 'video' ? 'aspect-video' : v === 'auto' ? 'aspect-auto' : `aspect-${v}`;

// --- COMPONENT ---
export const Box = React.forwardRef<HTMLDivElement, PropsWithChildren<BoxProps>>(
    ({
        as: Component = 'div',
        className,
        // Dimensions
        w, h, width, height, minW, maxW, minH, maxH, size,
        // Spacing
        m, mt, mb, ml, mr, mx, my,
        p, pt, pb, pl, pr, px, py,
        // Background & Color
        bg, color,
        // Border
        radius, border, borderT, borderR, borderB, borderL, borderX, borderY, borderColor, borderStyle,
        // Effects
        shadow, opacity, ring, ringColor,
        // Flex Item
        grow, shrink, flex, order, basis, alignSelf,
        // Display / Visibility
        display, d, visibility,
        // Positioning
        position, top, bottom, left, right, inset, insetX, insetY, zIndex,
        // Overflow
        overflow, overflowX, overflowY,
        // Transforms
        scale, scaleX, scaleY, rotate, translateX, translateY, skewX, skewY, transformOrigin,
        // Transitions
        transition, duration, ease, delay,
        // Interactivity
        cursor, pointerEvents, userSelect, touchAction,
        // Filters
        blur, brightness, contrast, grayscale, saturate, backdropBlur,
        // Object
        objectFit, objectPosition,
        // Aspect Ratio
        aspectRatio,
        children,
        ...props
    }, ref) => {

        const responsiveClasses = cn(
            // Dimensions
            mapResponsive(size, sizeMap),
            mapResponsive(w || width, widthMap),
            mapResponsive(h || height, heightMap),
            mapResponsive(minW, minWMap),
            mapResponsive(maxW, maxWMap),
            mapResponsive(minH, minHMap),
            mapResponsive(maxH, maxHMap),

            // Margin
            mapResponsive(m, mMap),
            mapResponsive(mt, mtMap),
            mapResponsive(mb, mbMap),
            mapResponsive(ml, mlMap),
            mapResponsive(mr, mrMap),
            mapResponsive(mx, mxMap),
            mapResponsive(my, myMap),

            // Padding
            mapResponsive(p, pMap),
            mapResponsive(pt, ptMap),
            mapResponsive(pb, pbMap),
            mapResponsive(pl, plMap),
            mapResponsive(pr, prMap),
            mapResponsive(px, pxMap),
            mapResponsive(py, pyMap),

            // Background & Color
            mapResponsive(bg, bgMap),
            mapResponsive(color, colorMap),

            // Border
            mapResponsive(radius, radiusMap),
            mapResponsive(border, borderMap),
            mapResponsive(borderT, borderTMap),
            mapResponsive(borderR, borderRMap),
            mapResponsive(borderB, borderBMap),
            mapResponsive(borderL, borderLMap),
            mapResponsive(borderX, borderXMap),
            mapResponsive(borderY, borderYMap),
            mapResponsive(borderColor, borderColorMap),
            mapResponsive(borderStyle, borderStyleMap),

            // Effects
            mapResponsive(shadow, shadowMap),
            mapResponsive(opacity, opacityMap),
            mapResponsive(ring, ringMap),
            mapResponsive(ringColor, ringColorMap),

            // Flex Item
            mapResponsive(grow, growMap),
            mapResponsive(shrink, shrinkMap),
            mapResponsive(flex, flexMap),
            mapResponsive(order, orderMap),
            mapResponsive(basis, basisMap),
            mapResponsive(alignSelf, alignSelfMap),

            // Display / Visibility
            mapResponsive(display || d, displayMap),
            mapResponsive(visibility, visibilityMap),

            // Positioning
            mapResponsive(position, positionMap),
            mapResponsive(top, topMap),
            mapResponsive(bottom, bottomMap),
            mapResponsive(left, leftMap),
            mapResponsive(right, rightMap),
            mapResponsive(inset, insetMap),
            mapResponsive(insetX, insetXMap),
            mapResponsive(insetY, insetYMap),
            mapResponsive(zIndex, zIndexMap),

            // Overflow
            mapResponsive(overflow, overflowMap),
            mapResponsive(overflowX, overflowXMap),
            mapResponsive(overflowY, overflowYMap),

            // Transforms
            mapResponsive(scale, scaleMap),
            mapResponsive(scaleX, scaleXMap),
            mapResponsive(scaleY, scaleYMap),
            mapResponsive(rotate, rotateMap),
            mapResponsive(translateX, translateXMap),
            mapResponsive(translateY, translateYMap),
            mapResponsive(skewX, skewXMap),
            mapResponsive(skewY, skewYMap),
            mapResponsive(transformOrigin, transformOriginMap),

            // Transitions
            mapResponsive(transition, transitionMap),
            mapResponsive(duration, durationMap),
            mapResponsive(ease, easeMap),
            mapResponsive(delay, delayMap),

            // Interactivity
            mapResponsive(cursor, cursorMap),
            mapResponsive(pointerEvents, pointerEventsMap),
            mapResponsive(userSelect, userSelectMap),
            mapResponsive(touchAction, touchActionMap),

            // Filters
            mapResponsive(blur, blurMap),
            mapResponsive(brightness, brightnessMap),
            mapResponsive(contrast, contrastMap),
            mapResponsive(grayscale, grayscaleMap),
            mapResponsive(saturate, saturateMap),
            mapResponsive(backdropBlur, backdropBlurMap),

            // Object
            mapResponsive(objectFit, objectFitMap),
            mapResponsive(objectPosition, objectPositionMap),

            // Aspect Ratio
            mapResponsive(aspectRatio, aspectRatioMap)
        );

        return (
            <Component
                ref={ref}
                className={cn(responsiveClasses, className)}
                {...props}
            >
                {children}
            </Component>
        );
    }
);

Box.displayName = "Box";
