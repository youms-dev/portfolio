"use client";

import { MOBILE_REGEX } from "@/constants/regex";
import clsx from "clsx";
import { Tailspin } from 'ldrs/react';
import 'ldrs/react/Tailspin.css';
import { forwardRef, HTMLAttributes, memo, ReactNode, useEffect, useRef } from "react";

interface Props extends HTMLAttributes<HTMLButtonElement> {
    rounded?: number;
    variant?: 1 | 2;
    width?: number | `${string}%`;
    height?: number | `${string}%`;
    children: ReactNode;
    type?: HTMLButtonElement["type"];
    loading?: boolean;
    loaderSize?: number;
    loaderColor?: string;
}

/**
 * @param rounded
 * @default 12
 * 
 * @param variant
 * @default 1
 * 
 * @param width
 * @default 150
 * 
 * @param height
 * @default 40
 * 
 * @param loading
 * 
 * @param loaderSize
 * @default 30
 * 
 * @param loaderColor
 * 
 * @returns Button component
 */

export const Button = memo(forwardRef<HTMLButtonElement, Props>(({ rounded = 12, variant = 1, width = 150, height = 45, children, type = "button", loading, loaderSize = 30, loaderColor, ...rest }: Props, buttonRef) => {
    const ref = useRef<HTMLDivElement>(null);
    const style = {
        width,
        height,
        borderRadius: rounded,
    }

    useEffect(() => {
        if (!ref.current) return;
        const container = ref.current;
        let x = 0;
        let y = 0;
        let isMobile = false;

        const onMouseEnter = (e: MouseEvent) => {
            if (isMobile || loading) return;
            x = e.clientX;
            y = e.clientY;
            container.classList.remove("transition-default");
            container.style.transition = "none";
        }

        const onMouseMove = (e: MouseEvent) => {
            if (isMobile || loading) return;
            const distanceX = e.clientX - x;
            const distanceY = e.clientY - y;

            container.style.transform = `translate(${distanceX * .2}px, ${distanceY * .2}px)`;
        }

        const onMouseLeave = () => {
            x = 0;
            y = 0;
            container.style.transition = `all .2s ease-in-out`;
            container.style.transform = `translate(0px, 0px)`;
            container.classList.add("transition-default");
        }

        const checkIsMobile = () => {
            isMobile = MOBILE_REGEX.test(navigator.userAgent);
        }

        checkIsMobile();

        if (loading) {
            onMouseLeave();
        }

        container.addEventListener("mouseenter", onMouseEnter);
        container.addEventListener("mousemove", onMouseMove);
        container.addEventListener("mouseleave", onMouseLeave);
        window.addEventListener("resize", checkIsMobile);

        return () => {
            container.removeEventListener("mouseenter", onMouseEnter);
            container.removeEventListener("mousemove", onMouseMove);
            container.removeEventListener("mouseleave", onMouseLeave);
            window.removeEventListener("resize", checkIsMobile);
        }
    }, [loading]);

    return (
        <button
            {...rest}
            ref={buttonRef}
            type={type}
            disabled={loading}
            style={style}
            className={clsx(
                "group interactive",
                "transition-default relative cursor-pointer",
                loading ? "opacity-60" : "active:scale-90"
            )}
        >
            <div
                ref={ref}
                style={style}
                className="transition-default absolute left-0 top-0 bg-black"
            >
                <div
                    style={style}
                    className={clsx(
                        "transition-default flex justify-center items-center overflow-hidden ",
                        variant == 1 && "bg-primary border border-accent-primary/20 lg:hover:bg-tertiary",
                        variant == 2 && "bg-accent-primary",
                    )}
                >
                    {
                        loading && (
                            <div
                                style={style}
                                className="transition-default absolute z-1 bg-black"
                            >
                                <div
                                    style={style}
                                    className="transition-default flex justify-center items-center bg-accent-primary"
                                >
                                    <Tailspin
                                        size={loaderSize}
                                        stroke="5"
                                        speed="0.9"
                                        color={variant == 1 ? "var(--accent-primary)" : "black"}
                                    />
                                </div>
                            </div>
                        )
                    }

                    <div className={clsx(
                        "transition-default flex justify-center items-center px-3overflow-hidden",
                        loading && "opacity-0",
                    )}>
                        {children}
                    </div>
                </div>
            </div>
        </button>
    );
}));