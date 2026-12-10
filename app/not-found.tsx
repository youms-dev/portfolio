"use client";

import { Button } from "@/components/button";
import { Container } from "@/components/container";
import FuzzyText from "@/components/react-bits/fuzzy-text";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function NotFound() {
    const { t } = useTranslation();
    const router = useRouter();

    return (
        <Container
            navigation={false}
            center
        >
            <div className="transition-default flex flex-col items-center gap-5">
                <FuzzyText
                    colorSplit={0}
                    trigger="always"
                    direction="horizontal"
                    baseIntensity={0.5}
                    hoverIntensity={0.5}
                    fuzzRange={30}
                    sliceSize={1}
                    fps={60}
                    transitionDuration={0}
                    intro
                    introDuration={1400}
                    letterSpacing={5}
                    enableHover
                    clickEffect={false}
                    glitchMode={false}
                    glitchInterval={2000}
                    glitchDuration={200}
                    fontSize={90}
                    fontFamily="sans"
                >
                    404
                </FuzzyText>

                <span className="transition-default sm:text-3xl text-2xl font-medium">
                    {t("not_found_item_1")}
                </span>

                <Button
                    variant={2}
                    onClick={() => {
                        if (history.length > 1) {
                            router.back();
                        }
                        else {
                            router.replace("/");
                        }
                    }}
                >
                    <span className="transition-default text-xl text-black font-bold">
                        {t("not_found_item_2")}
                    </span>
                </Button>
            </div>
        </Container>
    );
}