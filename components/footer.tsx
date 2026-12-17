"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGitlab, FaWhatsapp } from "react-icons/fa6";

export const Footer = () => {
    const { t, } = useTranslation();

    return (
        <footer className="transition-default relative w-full flex flex-col items-center mt-20 bg-white/2 pb-5">
            <div className="transition-default absolute top-0 w-full h-0.5 bg-linear-to-r from-transparent from-10% via-accent-primary/50 to-transparent to-90%" />

            <div className="transition-default min-[1300px]:max-w-325 grid min-[5000px]:grid-cols-2 sm:gap-20 gap-5 pt-10 px-3">
                <div className="transition-default flex flex-col items-center">
                    <div className="transition-default">
                        <Image
                            src="/img/logo.webp"
                            alt={`${process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? ""} logo`}
                            width={100}
                            height={100}
                            blurDataURL="/img/logo_blur.webp"
                            className="transition-default size-auto object-contain"
                        />
                    </div>

                    <span className="transition-default text-xl text-accent-primary font-lobster-two tracking-[4px] mt-3 text-center">
                        {process.env.NEXT_PUBLIC_DEVELOPER_NAME}
                    </span>

                    <Link
                        href={`mailto:"${process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? ""}" <${process.env.NEXT_PUBLIC_DEVELOPER_EMAIL ?? ""}>`}
                        className={clsx(
                            "interactive",
                            "transition-default mt-3",
                        )}
                    >
                        <span className="transition-default text-accent-primary font-bold">
                            {process.env.NEXT_PUBLIC_DEVELOPER_EMAIL}
                        </span>
                    </Link>
                </div>

                <div className="transition-default flex flex-col">
                    <span className="transition-default self-start text-white/80">
                        {t("footer_item_1")}
                    </span>

                    <div className="transition-default flex flex-col gap-3 mt-3">
                        <Link
                            href={process.env.NEXT_PUBLIC_DEVELOPER_GITLAB ?? ""}
                            target="blank"
                            className={clsx(
                                "interactive",
                                "transition-default flex items-center gap-3",
                            )}
                        >
                            <FaGitlab className="transition-default text-xl shrink-0" />

                            <span>
                                Gitlab
                            </span>
                        </Link>

                        <Link
                            href={process.env.NEXT_PUBLIC_DEVELOPER_GITLAB ?? ""}
                            target="blank"
                            className={clsx(
                                "interactive",
                                "transition-default flex items-center gap-3",
                            )}
                        >
                            <FaLinkedinIn className="transition-default text-xl shrink-0" />

                            <span>
                                LinkedIn
                            </span>
                        </Link>

                        <Link
                            href={`https://wa.me/${String(process.env.NEXT_PUBLIC_DEVELOPER_PHONE ?? "").replaceAll(" ", "")}`}
                            target="blank"
                            className={clsx(
                                "interactive",
                                "transition-default flex items-center gap-3",
                            )}
                        >
                            <FaWhatsapp className="transition-default text-xl shrink-0" />

                            <span>
                                Whatsapp
                            </span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="transition-default w-full flex justify-center mt-10">
                <span>
                    &copy; {new Date().getFullYear()} {t("footer_item_2")}
                </span>
            </div>
        </footer>
    );
}