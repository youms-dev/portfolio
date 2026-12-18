"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { FaChevronUp } from "react-icons/fa6";

export const ScrollToTopButton = () => {
    const [visible, setVisible] = useState<boolean>(false);
    const timeout = useRef<ReturnType<typeof setTimeout>>(null);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onScroll = () => {
            timeout.current && clearTimeout(timeout.current);

            const scroll = window.scrollY;
            const height = window.innerHeight;

            if (scroll >= height * .5) {
                setVisible(true);
                timeout.current = setTimeout(() => {
                    setVisible(false);
                }, 1500);
            }
            else {
                setVisible(false);
            }
        }

        const onMouseEnter = () => {
            timeout.current && clearTimeout(timeout.current);
            setVisible(true);
        }

        onScroll();

        ref.current?.addEventListener("mouseenter", onMouseEnter);
        ref.current?.addEventListener("mouseleave", onScroll);

        window.addEventListener("scroll", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            ref.current?.removeEventListener("mouseenter", onMouseEnter);
            ref.current?.removeEventListener("mouseleave", onScroll);
        }
    }, []);

    return (
        <div
            ref={ref}
            onClick={() => window.scrollTo({
                top: 0,
                behavior: "smooth",
            })}
            className={clsx(
                "interactive",
                "transition-default fixed right-0 bottom-0 bg-black rounded-full z-10000 sm:-translate-x-10 -translate-x-5 active:scale-90",
                !visible ? "opacity-0 pointer-events-none translate-y-full scale-0" : "-translate-y-10",
            )}
        >
            <div className="transition-default size-10 flex justify-center items-center rounded-full bg-white/90">
                <FaChevronUp className="transition-default text-black text-xl" />
            </div>
        </div>
    );
}