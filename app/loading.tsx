"use client";

import { Container } from "@/components/container";
import { formatString } from "@/utils/tools";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Loading() {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (ref.current) {
            ref.current.style.width = `100%`;
        }
    }, []);

    return (
        <Container
            navigation={false}
            center
        >
            <div className="transition-default flex flex-col items-center gap-5">
                <Image
                    src="/img/logo.webp"
                    alt="Logo"
                    width={100}
                    height={100}
                    loading="eager"
                    className="transition-default size-auto"
                />

                <span className="transition-default text-3xl font-medium font-lobster-two tracking-widest">
                    {formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "")}
                </span>

                <span
                    ref={ref}
                    className="transition-all duration-1000 ease-in-out w-0 h-1 bg-accent-secondary rounded-xl self-start"
                />
            </div>
        </Container>
    );
}