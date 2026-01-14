import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// UTILS
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// RESPONSIVE MAPPER
export type ResponsiveProp<T> = T | [T, T] | [T, T, T] | [T, T, T, T];

export function mapResponsive<T extends string | number>(
    prop: ResponsiveProp<T> | undefined,
    mapper: (value: T) => string
): string {
    if (prop === undefined) return "";

    // 1. Single Value (Mobile default)
    if (!Array.isArray(prop)) {
        return mapper(prop);
    }

    // 2. Array Values [mobile, matchesStart, desktop, large]
    const [mobile, tablet, desktop, large] = prop;
    const classes: string[] = [];

    if (mobile !== undefined) classes.push(mapper(mobile));
    if (tablet !== undefined) classes.push(`md:${mapper(tablet)}`);
    if (desktop !== undefined) classes.push(`lg:${mapper(desktop)}`);
    if (large !== undefined) classes.push(`xl:${mapper(large)}`);

    return classes.join(" ");
}
