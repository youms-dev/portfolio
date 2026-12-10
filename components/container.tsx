"use client";

import clsx from "clsx";
import { forwardRef, HTMLAttributes, memo, ReactNode } from "react";
import { Nav } from "./nav";

interface Props extends HTMLAttributes<HTMLElement> {
    children: ReactNode;
    centerX?: boolean;
    centerY?: boolean;
    center?: boolean;
}

export const Container = memo(forwardRef<HTMLElement, Props>(({ children, center, centerX, centerY, ...rest }: Props, ref) => {
    return (
        <main
            ref={ref}
            {...rest}
            className={clsx(
                "transition-default relative w-full min-h-dvh flex flex-col",
                center && !centerX && !centerY && "justify-center items-center",
                !center && centerX && !centerY && "items-center",
                !center && !centerX && centerY && "justify-center",
            )}
        >

            <Nav />

            {children}
        </main>
    );
}));