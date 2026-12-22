"use client";

import { MOBILE_REGEX } from "@/constants/regex";
import { createId } from "@paralleldrive/cuid2";
import clsx from "clsx";
import { createContext, memo, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { FaXmark } from "react-icons/fa6";

type Position = "left" | "center" | "right";

type ToastType = {
    id: string;
    value: string;
    timeout: number;
    type: "default" | "success" | "error" | "warning";
}

type ContextType = {
    setToast: (value: string, type?: ToastType["type"], duration?: number) => void;
}

const Context = createContext<ContextType>({
    setToast: () => { },
});

interface ToastProps extends ToastType {
    index: number;
    expanded: boolean;
    position: Position;
    mobile: boolean;
    onDelete: (id: string) => void;
    toasts: Required<ToastType>[];
}

const Toast = memo(({ value, index, expanded, position, mobile, onDelete, id, toasts, timeout: duration, type }: ToastProps) => {
    const active = useMemo(() => index == 0, [index, toasts]);
    const containerRef = useRef<HTMLDivElement>(null);
    const toastRef = useRef<HTMLDivElement>(null);
    const removeTimeout = useRef<ReturnType<typeof setTimeout>>(null);
    const deleteTimeout = useRef<ReturnType<typeof setTimeout>>(null);

    const handleDelete = useCallback(() => {
        const container = containerRef.current;

        if (container) {
            container.style.scale = "0";
        }

        deleteTimeout.current = setTimeout(() => {
            onDelete(id);
        }, 300);
    }, [id]);

    useEffect(() => {
        const container = containerRef.current;
        const toast = toastRef.current;
        const controller = new AbortController();

        if (!container || !toast) return;
        const p = toast.firstChild as HTMLDivElement | null;

        const collapsed = !active && !expanded;
        const defaultTransition = collapsed ? "transform .4s ease-in-out" : "";
        const transformBase = (collapsed
            ?
            `translateY(${Math.min(index * 10, 60)}px) scale(${Math.max(1 - (index * .15), .1)})`
            :
            "translateY(0px) scale(1)"
        );

        container.style.transition = defaultTransition;
        container.style.position = collapsed ? "absolute" : "relative";
        container.style.zIndex = collapsed ? `-${index}` : "1";
        container.style.pointerEvents = collapsed ? "none" : "auto";
        container.style.transform = transformBase;
        toast.style.height = collapsed ? "80px" : "";

        if (p) {
            p.style.opacity = collapsed ? "0" : "1";
        }

        let moving = false;
        let timeout: ReturnType<typeof setTimeout> | null = null;
        let x = 0;
        let startX = 0;

        const onPointerDown = (e: PointerEvent) => {
            timeout = setTimeout(() => {
                moving = true;
                startX = e.clientX;
            }, 200);
        }

        const onPointerMove = (e: PointerEvent) => {
            if (!moving) return;

            x = e.clientX - startX;

            container.style.transition = "none";
            container.style.transform = `${transformBase} translateX(${x}px)`;
        }

        const onPointerUp = (e: PointerEvent) => {
            if (!moving) return;
            const width = container.offsetWidth;

            if (Math.abs(x) >= width * .35) {
                handleDelete();
            }

            x = 0;
            startX = 0;
            moving = false;
            container.style.transition = defaultTransition;
            container.style.transform = `translateX(0px)`;
        }

        container.addEventListener("pointerdown", onPointerDown, {
            signal: controller.signal,
        });
        window.addEventListener("pointermove", onPointerMove, {
            signal: controller.signal,
        });
        window.addEventListener("pointerup", onPointerUp, {
            signal: controller.signal,
        });

        return () => {
            controller.abort();
            timeout && clearTimeout(timeout);
        }
    }, [active, expanded, toasts, handleDelete]);

    useEffect(() => {
        removeTimeout.current = setTimeout(handleDelete, duration);

        return () => {
            removeTimeout.current && clearTimeout(removeTimeout.current);
            deleteTimeout.current && clearTimeout(deleteTimeout.current);
        }
    }, [onDelete]);

    return (
        <div
            ref={containerRef}
            className={clsx(
                "group/toast",
                "transition-default relative w-full h-max bg-black rounded-2xl shadow-lg shadow-black/30 select-none",
            )}
        >
            <div
                onClick={handleDelete}
                className={clsx(
                    "transition-default absolute top-0 size-max bg-black rounded-full active:scale-[.9_!important]",
                    position == "left" ? "translate-x-4 right-0" : "-translate-x-4 -translate-y-3 left-0",
                    mobile && active && "opacity-100 scale-100 pointer-events-auto",
                    !mobile && "opacity-0 scale-0 pointer-events-none -translate-y-full group-hover/toast:opacity-100 group-hover/toast:-translate-y-4 group-hover/toast:pointer-events-auto group-hover/toast:scale-100",
                )}
            >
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
                <p className={clsx(
                    "transition-default text-center font-light whitespace-pre-line",
                    (!type || type == "default") && "text-white/80",
                    type == "success" && "text-emerald-500",
                    type == "warning" && "text-yellow-400",
                    type == "error" && "text-red-500 tracking-widest",
                )}>
                    {value}
                </p>
            </div>
        </div>
    );
});

interface Props {
    children: ReactNode;
    position?: Position;
}

export const ToastProvider = ({ children, position = "right" }: Props) => {
    const ref = useRef<HTMLDivElement>(null);
    const timeout = useRef<ReturnType<typeof setTimeout>>(null);
    const [toasts, setToasts] = useState<ToastType[]>([]);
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

    const createToast = useCallback((value: string, type?: ToastType["type"] | null, duration: number = 3000) => {
        setToasts(prev => [
            ...prev,
            {
                id: createId(),
                value,
                timeout: duration,
                type: type ?? "default",
            },
        ]);
    }, []);

    const onDelete = useCallback((id: string) => {
        setToasts(prev => prev.filter(t => t.id != id));
    }, []);

    return (
        <Context.Provider value={{
            setToast: createToast,
        }}>
            <div
                ref={ref}
                onMouseEnter={() => !isMobile && setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
                className={clsx(
                    "scrollbar-invisible",
                    "transition-default fixed top-0 min-[500px]:w-80 w-full max-h-dvh flex flex-col items-center gap-3 z-5000 px-5 sm:py-10 pt-15 pb-10 overscroll-contain",
                    toasts.length == 0 && "pointer-events-none -translate-y-full opacity-0",
                )}
            >
                <div className="transition-default absolute right-0 top-0 bg-black rounded-full sm:-translate-x-2 -translate-x-3 sm:translate-y-1 translate-y-3">
                    <div className="transition-default size-8.5 flex justify-center items-center bg-white/90 rounded-full">
                        <span className="transition-default text-black font-bold text-sm tracking-wide">
                            {toasts.length > 10 ? `10+` : toasts.length}
                        </span>
                    </div>
                </div>

                {
                    toasts
                        .reverse()
                        .map((t, i) => {
                            return (
                                <Toast
                                    key={t.id}
                                    id={t.id}
                                    value={t.value}
                                    index={i}
                                    expanded={expanded}
                                    position={position}
                                    mobile={isMobile}
                                    onDelete={onDelete}
                                    toasts={toasts}
                                    timeout={t.timeout}
                                    type={t.type}
                                />
                            );
                        })
                }
            </div>

            {children}
        </Context.Provider>
    );
}

export const useToast = () => useContext(Context);