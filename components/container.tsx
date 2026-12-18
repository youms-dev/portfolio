"use client";

import { MOBILE_REGEX } from "@/constants/regex";
import { SectionsRefs } from "@/types/navigation";
import clsx from "clsx";
import { forwardRef, HTMLAttributes, memo, ReactNode, useEffect, useRef, useState } from "react";
import { Footer } from "./footer";
import { Nav } from "./nav";
import { ScrollToTopButton } from "./scroll-to-top-button";

interface Props extends HTMLAttributes<HTMLElement> {
    children: ReactNode;
    centerX?: boolean;
    centerY?: boolean;
    center?: boolean;
    navigation?: boolean;
    refs?: SectionsRefs;
}

export const Container = memo(forwardRef<HTMLElement, Props>(({ children, center, centerX, centerY, navigation = true, refs, ...rest }: Props, ref) => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorCircleRef = useRef<HTMLDivElement>(null);
    const [displayed, setDisplayed] = useState<boolean>(false);

    useEffect(() => {
        const cursor = cursorRef.current;
        const circle = cursorCircleRef.current;

        if (!cursor || !circle) return;

        const onMouseMove = (e: MouseEvent) => {
            const x = e.clientX;
            const y = e.clientY;
            const cursorWidth = cursor.offsetWidth;
            const cursorHeight = cursor.offsetHeight;
            const circleWidth = circle.offsetWidth;
            const circleHeight = circle.offsetHeight;

            cursor.style.transform = `translate(${Math.max((x - (cursorWidth / 2)), 0)}px, ${Math.max((y - (cursorHeight / 2)), 0)}px)`;

            circle.style.transform = `translate(${Math.max((x - (circleWidth / 2)), 0)}px, ${Math.max((y - (circleHeight / 2)), 0)}px)`;
        }

        window.addEventListener("mousemove", onMouseMove);

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        const items = document.querySelectorAll(".interactive") as NodeListOf<HTMLElement>;

        items.forEach((item) => {
            const onMouseEnter = () => {
                document.documentElement.classList.add("cursor-active");
            }

            const onMouseLeave = () => {
                document.documentElement.classList.remove("cursor-active");
            }

            item.addEventListener("mouseenter", onMouseEnter, {
                signal: controller.signal,
            });

            item.addEventListener("mouseleave", onMouseLeave, {
                signal: controller.signal,
            });
        });

        return () => {
            controller.abort();
        }
    }, [children]);

    useEffect(() => {
        const onResize = () => {
            setDisplayed(!MOBILE_REGEX.test(navigator.userAgent));
        }

        onResize();

        window.addEventListener("resize", onResize);

        return () => {
            window.removeEventListener("resize", onResize);
        }
    }, []);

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
            {/* Navigation */}

            {
                navigation && (
                    <Nav refs={refs} />
                )
            }

            {/* Custom cursor */}

            <div
                ref={cursorRef}
                className={clsx(
                    "fixed left-0 top-0 size-1.5 bg-accent-primary rounded-full z-10000 pointer-events-none lg:group-[.cursor-active]/html:size-3",
                    !displayed && "hidden",
                )}
            />

            {/* Custom cursor circle */}

            <div
                ref={cursorCircleRef}
                className={clsx(
                    "transition-all duration-300 ease-linear fixed left-0 top-0 size-10 border border-accent-primary/50 rounded-full z-10000 pointer-events-none lg:group-[.cursor-active]/html:size-15",
                    !displayed && "hidden",
                )}
            />

            {/* Kids */}

            {children}

            {
                navigation && (
                    <>
                        <ScrollToTopButton />
                        <Footer />
                    </>
                )
            }
        </main>
    );
}));