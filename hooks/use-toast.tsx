"use client";

import { MOBILE_REGEX } from "@/constants/regex";
import { faker } from "@faker-js/faker";
import { createId } from "@paralleldrive/cuid2";
import clsx from "clsx";
import { createContext, memo, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { FaXmark } from "react-icons/fa6";

type ContextType = {
    position: "left" | "center" | "right";
}

const Context = createContext({});

interface ToastProps {
    value: string;
    index: number;
    expanded: boolean;
    position: ContextType["position"];
    mobile: boolean;
}

const Toast = memo(({ value, index, expanded, position, mobile }: ToastProps) => {
    const active = useMemo(() => index == 0, [index]);
    const containerRef = useRef<HTMLDivElement>(null);
    const toastRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const toast = toastRef.current;

        if (!container || !toast) return;
        const p = toast.firstChild as HTMLDivElement | null;

        const collapsed = !active && !expanded;

        container.style.transition = collapsed ? "transform .4s ease-in-out" : "";
        container.style.position = collapsed ? "absolute" : "relative";
        container.style.zIndex = collapsed ? `-${index}` : "1";
        container.style.pointerEvents = collapsed ? "none" : "auto";
        container.style.transform = (collapsed
            ? `translateY(${index * 10}px) scale(${1 - (index * .15)})`
            : "translateY(0px) scale(1)"
        );
        toast.style.height = collapsed ? "80px" : "";

        if (p) {
            p.style.opacity = collapsed ? "0" : "1";
        }
    }, [active, expanded]);

    return (
        <div
            ref={containerRef}
            className={clsx(
                "group/toast",
                "transition-default relative w-full h-max bg-black rounded-2xl shadow-lg shadow-black/30",
            )}
        >
            <div className={clsx(
                "transition-default absolute top-0 size-max bg-black rounded-full lg:group-hover/toast:opacity-100 lg:group-hover/toast:-translate-y-4 lg:group-hover/toast:pointer-events-auto lg:group-hover/toast:scale-100 active:scale-[.9_!important]",
                position == "left" ? "translate-x-4 right-0" : "-translate-x-4 -translate-y-3 left-0",
                mobile && index == 0 && "opacity-100 scale-100 pointer-events-auto",
                !mobile && "opacity-0 scale-0 pointer-events-none -translate-y-full",
            )}>
                <div className={clsx(
                    "group",
                    "transition-default size-max flex justify-center items-center p-1.5 rounded-full bg-white/5 border border-white/10 lg:hover:bg-accent-primary",
                )}>
                    <FaXmark className="transition-default text-white/90 shrink-0 text-lg lg:group-hover:text-black" />
                </div>
            </div>

            <div
                ref={toastRef}
                className="transition-default w-full min-h-15 flex justify-center items-center bg-white/10 rounded-2xl border border-white/5 px-3 py-2"
            >
                <p className="transition-default text-center text-white/80 font-light">
                    {value}
                </p>
            </div>
        </div>
    );
});

interface Props {
    children: ReactNode;
    position?: ContextType["position"];
}

export const ToastProvider = ({ children, position = "right" }: Props) => {
    const ref = useRef<HTMLDivElement>(null);
    const timeout = useRef<ReturnType<typeof setTimeout>>(null);
    const [toasts, setToasts] = useState<(Omit<ToastProps, "index" | "expanded" | "position" | "mobile"> & {
        id: string;
    })[]>([]);
    const [expanded, setExpanded] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (!ref.current) return;
            const container = ref.current;
            const windowWidth = window.innerWidth;

            setIsMobile(MOBILE_REGEX.test(navigator.userAgent));

            if (windowWidth >= 500 && !isMobile) {
                if (position == "center") {
                    container.style.left = `${(windowWidth / 2) - (container.offsetWidth / 2)}px`;
                    container.style.right = "";
                }
                else if (position == "right") {
                    container.style.right = `0px`;
                    container.style.left = "";
                }
                else {
                    container.style.left = `0px`;
                    container.style.right = "";
                }
            }
            else {
                container.style.left = `${(windowWidth / 2) - (container.offsetWidth / 2)}px`;
                container.style.right = "";
                setExpanded(false);
            }
        }

        const onResize = () => {
            timeout.current && clearTimeout(timeout.current);
            timeout.current = setTimeout(handleResize, 200);
        }

        handleResize();

        window.addEventListener("resize", onResize);

        return () => {
            window.removeEventListener("resize", onResize);
        }
    }, [position]);

    const fn = () => setToasts(Array(5).fill(0).map(() => ({
        id: createId(),
        value: faker.lorem.sentence(),
    })));

    useEffect(() => {
        fn();
    }, []);

    return (
        <Context.Provider value={{}}>
            <div
                ref={ref}
                onClick={fn}
                onMouseEnter={() => !isMobile && setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
                className={clsx(
                    "scrollbar-invisible",
                    "transition-default fixed top-0 min-[500px]:w-80 w-full max-h-dvh flex flex-col items-center gap-3 z-5000 px-5 sm:py-10 pt-15 pb-10 overflow-y-auto overscroll-contain",
                )}
            >
                {
                    toasts.map((t, i) => {
                        return (
                            <Toast
                                key={t.id}
                                value={t.value}
                                index={i}
                                expanded={expanded}
                                position={position}
                                mobile={isMobile}
                            />
                        );
                    })
                }
            </div>

            {children}
        </Context.Provider>
    );
}

// export const useToast = () => useContext(Context);