"use client";

import { Button } from "@/components/button";
import { Container } from "@/components/container";
import AnimatedContent from "@/components/react-bits/animated";
import RippleGrid from "@/components/react-bits/background";
import ReflectiveCard from "@/components/react-bits/reflective-card";
import TextType from "@/components/react-bits/typed-text";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaDownload, FaLongArrowAltRight } from "react-icons/fa";

export default function Home() {
  const [firstSectionHeight, setFirstSectionHeight] = useState<number>(0);
  const firstSectionRef = useRef<HTMLDivElement>(null);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const onResize = () => {
      const item = firstSectionRef.current;

      if (!item) return;
      setFirstSectionHeight(item.offsetHeight);
    }

    onResize();

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    }
  }, []);

  return (
    <Container centerX>

      {/* Section 1 */}

      <div
        ref={firstSectionRef}
        className="transition-default relative w-full min-h-dvh flex justify-center"
      >
        <div
          style={{
            height: firstSectionHeight,
          }}
          className="transition-default absolute w-full"
        >
          <RippleGrid
            color="white"
            cellSize={48}
            rippleStrength={1}
            autoRipple="center"
            variant="lines"
            lineWidth={1}
            glow={0.6}
            rippleSpeed={1}
            rippleSize={1}
            rippleInterval={2.6}
            tilt={0}
            rotation={0}
            fade={0.5}
            opacity={1}
            mouseInteraction
            clickRipple
            intro
            lightMode={false}
          />
        </div>

        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.1}
          threshold={0.1}
          className="transition-default absolute left-0 top-0 min-[1300px]:w-325 w-full min-h-full flex justify-between z-1 bg-primary/80 pt-30 md:px-20 px-5"
        >

          {/* Left side */}

          <div className="transition-default min-[1000px]:w-1/2 w-full flex flex-col">
            <span className="transition-default text-xl">
              {t("home_item_1")}
            </span>

            <div className="transition-default flex flex-wrap gap-5 mt-3">
              <div className="transition-default w-max flex flex-col gap-3">
                <span className="transition-default text-6xl font-bold text-accent-primary font-lobster-two tracking-widest">
                  {String(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "").split(" ").shift() ?? ""}
                </span>

                <div className="transition-default w-full h-0.5 bg-accent-primary/80" />
              </div>

              <span className="transition-default text-6xl font-bold text-white/90 font-lobster-two tracking-widest text-nowrap">
                {String(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "").split(" ").pop() ?? ""}
              </span>
            </div>

            <div className="transition-default flex gap-5 mt-8">
              <TextType
                text={Array(3).fill(0).map((_, i) => t(`home_typed_item_${i + 1}`))}
                typingSpeed={75}
                pauseDuration={1500}
                deletingSpeed={50}
                deleteMode="backspace"
                typeEffect="blur"
                mistakes={0}
                cursorStyle="character"
                cursorGlide
                showCursor
                cursorColor="currentColor"
                prefixColor="currentColor"
                cursorBlinkDuration={0.5}
                cursorCharacter="_"
                className="transition-default text-2xl text-accent-primary font-bold font-[spaceGrotesk]"
              />
            </div>

            <p className="transition-default mt-10 max-sm:mb-5">
              {t("home_item_2")}
            </p>

            <div className="transition-default w-full flex flex-wrap items-center gap-5 mt-5">
              <Button
                variant={2}
                width={180}
                rounded={9999}
              >
                <span className="transition-default text-black font-medium">
                  {t("home_item_3")}
                </span>

                <FaLongArrowAltRight className="transition-default text-black ml-2 translate-y-[1.5px] lg:group-hover:translate-x-1.5" />
              </Button>

              <Button
                variant={1}
                rounded={9999}
              >
                <span className="transition-default text-accent-primary font-medium">
                  {t("home_item_4")}
                </span>
              </Button>

              <button
                className="transition-default w-40 h-12 flex justify-center items-center gap-3 cursor-pointer shrink-0 rounded-full lg:hover:bg-tertiary lg:hover:gap-5 active:scale-90"
              >
                <span className="transition-default text-accent-primary font-medium">
                  {t("home_item_5")}
                </span>

                <FaDownload className="transition-default text-accent-primary ml-2 translate-y-[1.5px] lg:group-hover:translate-x-1.5" />
              </button>
            </div>
          </div>

          {/* Right side */}

          <div className="transition-default w-80 h-100 max-[1000px]:hidden">
            <ReflectiveCard
              name={process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? ""}
              role={t("home_typed_item_1")}
              webcam={false}
              tint="#ffffff"
              metalness={1}
              roughness={0.3}
              blurStrength={6}
              shine={1}
              glare={0.5}
              grayscale={1}
              warp={0.6}
              warpScale={1}
              bevel={30}
              tiltStrength={12}
              radius={24}
              enableTilt
              intro
              width="100%"
              height="100%"
              idLabel="Email"
              idValue={process.env.NEXT_PUBLIC_DEVELOPER_EMAIL}
            />
          </div>
        </AnimatedContent>
      </div>
    </Container>
  );
}
