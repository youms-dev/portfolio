"use client";

import { useLanguage } from "@/hooks/use-language";
import { SectionsRefs } from "@/types/navigation";
import { formatString } from "@/utils/tools";
import clsx from "clsx";
import Image from "next/image";
import { HTMLAttributes, memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const SECTIONS_ORDER: (keyof SectionsRefs)[] = [
    "homeRef",
    "carouselRef",
    "aboutRef",
    "methodologyRef",
    "skillsRef",
    "projectsRef",
    "experienceRef",
    "contactRef",
];

const NAV_SECTIONS: (keyof SectionsRefs)[] = [
    "homeRef",
    "aboutRef",
    "skillsRef",
    "projectsRef",
    "experienceRef",
    "contactRef",
];

const MARKER_OFFSET = 100;

interface NavLinkProps extends HTMLAttributes<HTMLDivElement> {
    title: string;
    active: boolean;
    navbarActive: boolean;
}

const NavLink = memo(({ title, active, navbarActive, ...rest }: NavLinkProps) => {
    return (
        <div
            {...rest}
            className={clsx(
                "group interactive",
                "transition-default relative min-[1100px]:w-28 w-[80%] h-10 flex flex-col items-center cursor-pointer active:scale-90",
                !navbarActive && "max-[1100px]:delay-200 max-[1100px]:translate-y-[-100dvh]",
            )}
        >
            {
                active && (
                    <div className="transition-default absolute min-[1100px]:w-[118%] w-full h-full bg-white/3 rounded-2xl pointer-events-none" />
                )
            }

            <div className="transition-default relative size-full flex justify-center items-center z-1">
                <span
                    suppressHydrationWarning
                    className={clsx(
                        "transition-default min-[1100px]:text-sm text-xl",
                        active ? "font-medium text-white/70" : "opacity-70 lg:group-hover:text-white/70 lg:group-hover:opacity-100 lg:group-hover:font-medium lg:group-hover:transition-none",
                    )}
                >
                    {title}
                </span>

                <div className={clsx(
                    "transition-default absolute bottom-0 h-0.5 bg-accent-primary pointer-events-none -translate-y-1",
                    active ? "w-1/2" : "w-0 lg:group-hover:w-1/2",
                )} />
            </div>
        </div>
    );
});

interface Props {
    refs?: SectionsRefs;
}

export const Nav = ({ refs }: Props) => {
    const { t, i18n } = useTranslation();
    const { changeLanguage } = useLanguage();
    const [navbarActive, setNavbarActive] = useState<boolean>(false);
    const random = useRef<number>(0);
    const [activeLink, setActiveLink] = useState<number | null>(0);
    const resizeTimeout = useRef<ReturnType<typeof setTimeout>>(null);

    const links = useMemo(() => {
        return (Array(NAV_SECTIONS.length)
            .fill(0)
            .map((_, i) => t(`nav_link_${i + 1}`))
        );
    }, [i18n.language]);

    const toggleNavbar = useCallback(() => {
        random.current = Math.random();
        setNavbarActive(prev => !prev);
    }, []);

    useEffect(() => {
        const onScroll = () => {
            if (!refs) return;

            let current: keyof SectionsRefs | null = null;

            for (const key of SECTIONS_ORDER) {
                const item = refs[key];

                if (!item.current) continue;

                const { top } = item.current.getBoundingClientRect();

                if (top > MARKER_OFFSET) break;

                current = key;
            }

            const index = current ? NAV_SECTIONS.indexOf(current) : -1;

            setActiveLink(index === -1 ? null : index);
        }

        const onResize = () => {
            resizeTimeout.current && clearTimeout(resizeTimeout.current);
            resizeTimeout.current = setTimeout(onScroll, 200);
        }

        onScroll();

        window.addEventListener("scroll", onScroll);
        window.addEventListener("resize", onResize);

        return () => {
            resizeTimeout.current && clearTimeout(resizeTimeout.current);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
        }
    }, [refs]);

    const handleLinkClick = useCallback((index: number) => {
        if (!refs) return;

        const item = refs[NAV_SECTIONS[index]].current;

        if (item && activeLink != index) {
            const { top } = item.getBoundingClientRect();

            window.scrollTo({
                top: window.scrollY + top - MARKER_OFFSET,
                behavior: "smooth",
            });
        }

        setNavbarActive(false);
    }, [refs, activeLink]);

    return (
        <nav className="transition-default fixed top-0 min-[1300px]:w-280 w-[95%] h-16 bg-black z-1000 rounded-full translate-y-5">
            <div className="transition-default size-full flex justify-between max-[270px]:justify-end items-center bg-white/7 rounded-full border border-white/5 px-3 max-md:px-5">

                {/* Logo */}

                <div
                    onClick={() => handleLinkClick(0)}
                    className="transition-default flex max-[270px]:hidden items-center gap-1 min-[1100px]:shrink-0"
                >
                    <Image
                        src="/img/logo.webp"
                        alt="Logo"
                        width={40}
                        height={40}
                        loading="eager"
                        className="transition-default max-[330px]:hidden size-auto object-contain"
                    />

                    <span className="transition-default text-lg font-medium font-lobster-two tracking-widest">
                        {formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "")}
                    </span>
                </div>

                {/* Links */}

                <div className={clsx(
                    "min-[1100px]:transition-default max-[1100px]:fixed max-[1100px]:left-0 max-[1100px]:top-0 max-[1100px]:w-full max-[1100px]:h-dvh h-max flex max-[1100px]:justify-center max-[1100px]:pb-10",
                    navbarActive && "max-[1100px]:transition-default max-[1100px]:max-[1100px]:translate-y-25",
                    !navbarActive && "max-[1100px]:transition-all max-[1100px]:duration-1000 max-[1100px]:ease-in-out max-[1100px]:translate-y-[calc(100dvh+100dvh*0.5)] max-[1100px]:pointer-events-none",
                    !navbarActive && random.current >= .5 && "max-[1100px]:animate-[navbar-right-fall_1s_1_ease-in-out]",
                    !navbarActive && random.current < .5 && "max-[1100px]:animate-[navbar-left-fall_1s_1_ease-in-out]",
                )}>
                    <div
                        onClick={toggleNavbar}
                        className="transition-default absolute left-0 top-0 size-full min-[1100px]:hidden"
                    />

                    <div className="transition-default min-[400px]:max-[1100px]:w-85 max-[400px]:w-[85%] max-[1100px]:h-100 bg-black max-[1100px]:rounded-2xl z-1">
                        <div className={clsx(
                            "scrollbar-invisible",
                            "transition-default size-full flex max-[1100px]:flex-col items-center max-[1100px]:gap-3 bg-white/7 max-[1100px]:overflow-y-auto max-[1100px]:py-5 max-[1100px]:rounded-2xl max-[1100px]:shadow-lg max-[1100px]:shadow-black/30",
                        )}>
                            {
                                links.map((l, i) => (
                                    <NavLink
                                        key={i}
                                        title={l}
                                        active={activeLink == i}
                                        navbarActive={navbarActive}
                                        onClick={() => handleLinkClick(i)}
                                    />
                                ))
                            }
                        </div>
                    </div>
                </div>

                {/* Language & menu icon */}

                <div className={clsx(
                    "interactive",
                    "transition-default flex items-center gap-5 shrink-0",
                )}>

                    {/* Language */}

                    <div className="transition-default relative flex w-25 h-10 items-center bg-white/4 rounded-full border border-white/5 px-2 shrink-0">
                        <div className={clsx(
                            "transition-default absolute left-0 w-1/2 h-[80%] bg-accent-primary rounded-2xl",
                            i18n.language == "fr" ? "translate-x-1" : "translate-x-11",
                        )} />

                        <div
                            onClick={() => changeLanguage("fr")}
                            className="transition-default w-1/2 h-full flex justify-center items-center z-1 cursor-pointer active:scale-90"
                        >
                            <span className={clsx(
                                "transition-default text-black",
                                i18n.language == "fr" ? "font-bold" : "font-medium text-white/30",
                            )}>
                                Fr
                            </span>
                        </div>

                        <div
                            onClick={() => changeLanguage("en")}
                            className="transition-default w-1/2 h-full flex justify-center items-center z-1 cursor-pointer active:scale-90"
                        >
                            <span className={clsx(
                                "transition-default text-black",
                                i18n.language == "en" ? "font-bold" : "font-medium text-white/30",
                            )}>
                                En
                            </span>
                        </div>
                    </div>

                    {/* Menu icon */}

                    <div
                        onClick={toggleNavbar}
                        className="transition-default relative min-[1100px]:hidden size-6 flex flex-col justify-center items-end gap-1 shrink-0 cursor-pointer sm:mr-5 active:scale-90"
                    >
                        <div className={clsx(
                            "transition-default w-full h-0.5 bg-accent-primary",
                            navbarActive && "rotate-45 translate-y-1",
                        )} />
                        <div className={clsx(
                            "transition-default h-0.5 bg-accent-primary",
                            navbarActive ? "w-full -rotate-45 -translate-y-0.5" : "w-2/3",
                        )} />
                    </div>
                </div>
            </div>
        </nav>
    );
}