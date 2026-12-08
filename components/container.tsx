"use client";

import { forwardRef, HTMLAttributes, memo, ReactNode } from "react";

interface Props extends HTMLAttributes<HTMLElement> {
    children: ReactNode;
}

export const Container = memo(forwardRef<HTMLElement, Props>(({ children, ...rest }: Props, ref) => {
    return (
        <main className="transition-default">

        </main>
    );
}));