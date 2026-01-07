/// <reference types="vite/client" />

declare module 'lucide-react' {
    import { FC, SVGProps } from 'react';
    export interface IconProps extends SVGProps<SVGSVGElement> {
        size?: number | string;
        absoluteStrokeWidth?: boolean;
    }
    export type Icon = FC<IconProps>;
    export type LucideIcon = Icon;
    export type LucideProps = IconProps;
    
    // UI Component icons
    export const ChevronDown: Icon;
    export const ChevronUp: Icon;
    export const ChevronLeft: Icon;
    export const ChevronRight: Icon;
    export const ArrowLeft: Icon;
    export const ArrowRight: Icon;
    export const Check: Icon;
    export const Search: Icon;
    export const Circle: Icon;
    export const Dot: Icon;
    export const MoreHorizontal: Icon;
    export const GripVertical: Icon;
    export const PanelLeft: Icon;
    
    // Project-specific icons
    export const Coffee: Icon;
    export const Leaf: Icon;
    export const Clock: Icon;
    export const MapPin: Icon;
    export const Phone: Icon;
    export const Mail: Icon;
    export const X: Icon;
    export const Menu: Icon;
    export const Facebook: Icon;
    export const Instagram: Icon;
    export const Bed: Icon;
    export const UtensilsCrossed: Icon;
    export const Dumbbell: Icon;
    export const Sparkles: Icon;
    export const Shield: Icon;
    export const Wifi: Icon;
    export const Tv: Icon;
    export const Bath: Icon;
    export const Mountain: Icon;
    export const Users: Icon;
    export const Crown: Icon;
    export const Award: Icon;
    export const Heart: Icon;
}

declare module '*.jpg' {
    const content: string;
    export default content;
}

declare module '*.png' {
    const content: string;
    export default content;
}
