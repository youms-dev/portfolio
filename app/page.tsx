"use client";

import { Button } from "@/components/button";
import { Container } from "@/components/container";
import AnimatedContent from "@/components/react-bits/animated";
import RippleGrid from "@/components/react-bits/background";
import DecryptedText from "@/components/react-bits/decrypted-text";
import ReflectiveCard from "@/components/react-bits/reflective-card";
import TextType from "@/components/react-bits/typed-text";
import { formatString } from "@/utils/tools";
import clsx from "clsx";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaDownload, FaLongArrowAltRight } from "react-icons/fa";

const TECHS = [
  "Expo",
  "React",
  "Next.js",
  "Laravel",
  "React native",
  "Tailwind CSS",
  "MySQL",
  "NestJS",
  "Gitlab",
  "PostgreSQL",
  "Github",
  "Supabase",
  "PHP",
  "Git",
];

const SKILLS = [
  "React",
  "Laravel",
  "Next.js",
  "PHP",
  "NestJS",
  "Typescript",
  "Kotlin",
  "Javascript",
  "React native",
  "TailwindCSS",
  "Spring boot",
]

export default function Home() {
  const [firstSectionHeight, setFirstSectionHeight] = useState<number>(0);
  const { t, i18n } = useTranslation();
  const resizeTimeout = useRef<ReturnType<typeof setTimeout>>(null);
  const [repeat, setRepeat] = useState<number>(2);
  const techsResizeTimeout = useRef<ReturnType<typeof setTimeout>>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onResize = () => {
      resizeTimeout.current && clearTimeout(resizeTimeout.current);

      const item = homeRef.current;

      if (!item) return;

      resizeTimeout.current = setTimeout(() => {
        setFirstSectionHeight(item.offsetHeight);
      }, 200);
    }

    onResize();

    window.addEventListener("resize", onResize);

    return () => {
      resizeTimeout.current && clearTimeout(resizeTimeout.current);
      window.removeEventListener("resize", onResize);
    }
  }, []);

  useEffect(() => {
    const onResize = () => {
      techsResizeTimeout.current && clearTimeout(techsResizeTimeout.current);
      techsResizeTimeout.current = setTimeout(() => {
        const nb = Math.ceil(window.innerWidth / ((TECHS.length * 120 * 2)));

        setRepeat(Math.max(nb, 3));
      }, 200);
    }

    onResize();

    window.addEventListener("resize", onResize);

    return () => {
      techsResizeTimeout.current && clearTimeout(techsResizeTimeout.current);
      window.removeEventListener("resize", onResize);
    }
  }, []);

  return (
    <Container
      centerX
      refs={{
        homeRef,
        aboutRef,
        skillsRef,
        projectsRef,
        experienceRef,
        servicesRef,
        contactRef,
      }}
    >

      {/* Section 1 -- Home */}

      <div
        ref={homeRef}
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

        <div className="transition-default absolute left-0 top-0 size-full bg-primary/70 z-1" />

        <div className="transition-default min-[1300px]:w-325 w-full min-h-full flex justify-between items-center z-2 md:px-20 px-5">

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

            <div className="transition-default w-full flex max-sm:flex-col flex-wrap items-center gap-5 mt-5">
              <div className="transition-default sm:w-45 w-full">
                <Button
                  variant={2}
                  width="100%"
                  rounded={9999}
                >
                  <span className="transition-default text-black font-medium">
                    {t("home_item_3")}
                  </span>

                  <FaLongArrowAltRight className="transition-default text-black ml-2 translate-y-[1.5px] lg:group-hover:translate-x-1.5" />
                </Button>
              </div>

              <div className="transition-default sm:w-40 w-full">
                <Button
                  variant={1}
                  width="100%"
                  rounded={9999}
                >
                  <span className="transition-default text-accent-primary font-medium">
                    {t("home_item_4")}
                  </span>
                </Button>
              </div>

              <button
                className="transition-default sm:w-40 w-full h-12 flex justify-center items-center gap-3 cursor-pointer shrink-0 rounded-full lg:hover:bg-tertiary lg:hover:gap-5 active:scale-90"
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
        </div>
      </div>

      {/* Section 2 -- Carousel */}

      <div className={clsx(
        "scrollbar-invisible",
        "transition-default w-full h-20 flex bg-secondary overflow-x-auto overflow-y-hidden border-y border-y-accent-primary/10 pointer-events-none select-none",
      )
      } >
        <div className="transition-default w-max flex items-center gap-5 animate-[carousel_20s_infinite_linear]">
          {
            Array(repeat).fill(0).map((_, i) => (
              TECHS.map((t, j) => (
                <div
                  key={i + j}
                  className="transition-default flex items-center gap-4 shrink-0"
                >
                  <span className="transition-default text-xs opacity-70">
                    &bull;
                  </span>

                  <span className="transition-default shrink-0 text-sm opacity-70">
                    {t}
                  </span>
                </div>
              ))
            ))
          }
        </div>
      </div>

      {/* Section 3 -- About */}

      <div className="transition-default relative w-full min-h-dvh flex flex-col items-center mt-20" >
        <div className="transition-default max-w-full flex items-center">
          <div className="transition-default w-8 h-px bg-accent-primary/80 shrink-0" />

          <span className="transition-default max-w-[80%] mx-5 text-accent-primary font-rye truncate">
            {t("about_item_1")}
          </span>

          <div className="transition-default w-8 h-px bg-accent-primary/80 shrink-0" />
        </div>

        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.2}
          ease="elastic.out(1, 0.5)"
          blur={0}
          stagger={0.1}
          threshold={0.1}
          className="transition-default min-[1300px]:w-325 w-full min-h-full flex flex-col items-center mt-5"
        >
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex flex-col items-center gap-8 mt-5"
          >
            <h2 className="transition-default text-5xl text-white/90 font-space-grotesk text-center font-bold">
              <DecryptedText
                text={t("about_item_2")}
                animateOn="view"
                effect="scramble"
                sequential
                revealDirection="start"
                speed={40}
                maxIterations={10}
                hoverRadius={100}
                scrambleColor={"var(--accent-primary)"}
                loop={false}
                loopDelay={2000}
                useOriginalCharsOnly={false}
                characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
                className="revealed"
                encryptedClassName="encrypted"
                clickMode="once"
              />
            </h2>

            <span className="transition-default text-lg">
              {t("about_item_3")}
            </span>
          </AnimatedContent>

          <div className="transition-default w-full flex max-[870px]:flex-col-reverse min-[870px]:justify-between max-[870px]:items-center gap-10 min-[1000px]:px-20 sm:px-10 px-5 min-[870px]:mt-15 mt-10">

            {/* Left side */}

            <div className={clsx(
              "scrollbar-invisible",
              "transition-default relative min-[500px]:w-110 w-full min-h-100 flex flex-col justify-center gap-1 bg-tertiary rounded-3xl border border-white/5 px-10 pt-10 min-[550px]:pb-25 pb-10 shrink-0 max-[500px]:overflow-x-auto text-nowrap",
            )}>
              <div className="transition-default absolute right-0 bottom-0 size-35 flex max-[550px]:hidden flex-col justify-center items-center bg-white/90 translate-10 rounded-full p-2">
                <span className="transition-default text-3xl text-black font-bold font-jet-brains-mono">
                  4+
                </span>

                <span className="transition-default text-black font-bold font-jet-brains-mono text-center text-xs">
                  {t("about_left_side_item_4")}
                </span>
              </div>

              {/* 1 */}

              <div className="transition-default flex items-center gap-5">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 translate-y-px">
                  1
                </span>
                <span className="transition-default text-sm opacity-30 italic">
                  // {t("about_left_side_item_1")}
                </span>
              </div>

              {/* 2 */}

              <div className="transition-default flex items-center gap-5">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 translate-y-px">
                  2
                </span>

                <div className="transition-default flex items-center gap-2">
                  <span className="transition-default text-sm text-keyword">
                    const
                  </span>

                  <span className="transition-default text-sm text-function">
                    {t("about_left_side_item_2")}
                  </span>

                  <span className="transition-default text-sm">
                    =
                  </span>

                  <span className="transition-default text-sm opacity-60">
                    {"{"}
                  </span>
                </div>
              </div>

              {/* 3 */}

              <div className="transition-default flex items-center gap-8">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 translate-y-px">
                  3
                </span>

                <div className="transition-default flex items-center gap-2">
                  <span className="transition-default text-sm text-property">
                    <span>
                      name
                    </span>

                    <span className="transition-default text-function/50 ml-1">
                      :
                    </span>
                  </span>

                  <span className="transition-default text-sm">
                    <span className="transition-default text-string">
                      "{process.env.NEXT_PUBLIC_DEVELOPER_NAME}"
                    </span>

                    <span>
                      ,
                    </span>
                  </span>
                </div>
              </div>

              {/* 4 */}

              <div className="transition-default flex items-center gap-8">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 translate-y-px">
                  4
                </span>

                <div className="transition-default flex items-center gap-2">
                  <span className="transition-default text-sm text-property">
                    <span>
                      role
                    </span>

                    <span className="transition-default text-function/50 ml-1">
                      :
                    </span>
                  </span>

                  <span className="transition-default text-sm">
                    <span className="transition-default text-string">
                      "{t("about_left_side_item_3")}"
                    </span>

                    <span>
                      ,
                    </span>
                  </span>
                </div>
              </div>

              {/* 5 */}

              <div className="transition-default flex items-center gap-8">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 translate-y-px">
                  5
                </span>

                <div className="transition-default flex items-center gap-2">
                  <span className="transition-default text-sm text-property">
                    <span>
                      skills
                    </span>

                    <span className="transition-default text-function/50 ml-1">
                      :
                    </span>
                  </span>

                  <span className="transition-default text-sm opacity-60">
                    {"["}
                  </span>
                </div>
              </div>

              {/* 6 to 16 */}

              {
                SKILLS.map((item, i) => {
                  const row = 6 + i;

                  return (
                    <div
                      key={i}
                      className={clsx(
                        "transition-default flex items-center",
                        String(row).length > 1 ? "gap-8" : "gap-10",
                      )}
                    >
                      <span className={clsx(
                        "transition-default text-xs font-jet-brains-mono text-white opacity-10 translate-y-px",
                        String(row).length > 1 && "-translate-x-1.5",
                      )}>
                        {6 + i}
                      </span>

                      <div className="transition-default flex flex-col">
                        <span className="transition-default text-sm">
                          <span className="transition-default text-string">
                            "{item}"
                          </span>

                          <span>
                            ,
                          </span>
                        </span>
                      </div>
                    </div>
                  )
                })
              }

              {/* 17 */}

              <div className="transition-default flex items-center gap-7">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 -translate-x-1.5 translate-y-px">
                  17
                </span>

                <span className="transition-default text-sm opacity-60">
                  {"],"}
                </span>
              </div>

              {/* 18 */}

              <div className="transition-default flex items-center gap-7">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 -translate-x-1.5 translate-y-px">
                  18
                </span>

                <div className="transition-default flex items-center gap-2">
                  <span className="transition-default text-sm">
                    <span className="transition-default text-property">
                      available
                    </span>

                    <span className="transition-default text-function/50 ml-1">
                      :
                    </span>
                  </span>

                  <span className="transition-default text-sm">
                    <span className="transition-default text-sm text-keyword">
                      true
                    </span>

                    <span>
                      ,
                    </span>
                  </span>
                </div>
              </div>

              {/* 19 */}

              <div className="transition-default flex items-center gap-7">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 -translate-x-1.5 translate-y-px">
                  19
                </span>

                <div className="transition-default flex items-center gap-2">
                  <span className="transition-default text-sm">
                    <span className="transition-default text-property">
                      email
                    </span>

                    <span className="transition-default text-function/50 ml-1">
                      :
                    </span>
                  </span>

                  <span className="transition-default text-sm">
                    <Link href={`mailto:"${formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "")}" <${(process.env.NEXT_PUBLIC_DEVELOPER_EMAIL ?? "").toLowerCase()}>`}>
                      <span className="transition-default text-sm text-string">
                        "{process.env.NEXT_PUBLIC_DEVELOPER_EMAIL}"
                      </span>
                    </Link>

                    <span>
                      ,
                    </span>
                  </span>
                </div>
              </div>

              {/* 20 */}

              <div className="transition-default flex items-center gap-7">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 -translate-x-1.5 translate-y-px">
                  20
                </span>

                <div className="transition-default flex items-center gap-2">
                  <span className="transition-default text-sm">
                    <span className="transition-default text-property">
                      phone
                    </span>

                    <span className="transition-default text-function/50 ml-1">
                      :
                    </span>
                  </span>

                  <span className="transition-default text-sm">
                    <Link href={`tel:${(process.env.NEXT_PUBLIC_DEVELOPER_PHONE ?? "").replaceAll(" ", "")}`}>
                      <span className="transition-default text-sm text-string">
                        "{process.env.NEXT_PUBLIC_DEVELOPER_PHONE}"
                      </span>
                    </Link>

                    <span>
                      ,
                    </span>
                  </span>
                </div>
              </div>

              {/* 21 */}

              <div className="transition-default flex items-center gap-3">
                <span className="transition-default text-xs font-jet-brains-mono text-white opacity-10 -translate-x-1.5 translate-y-px">
                  21
                </span>

                <span className="transition-default text-sm opacity-60">
                  {"}"};
                </span>
              </div>
            </div>

            {/* Right side */}

            <div className="transition-default w-full flex flex-col items-center">
              <div className="transition-default w-full">
                <h3 className="transition-default text-white/90 font-bold font-jet-brains-mono text-lg">
                  {t("about_right_side_item_1")}
                </h3>
              </div>

              <p className="transition-default mt-5">
                {t("about_right_side_item_2")}
              </p>

              <p className="transition-default mt-5">
                {t("about_right_side_item_3")}
              </p>

              <div className="transition-default w-full grid min-[900px]:grid-cols-2 min-[400px]:max-[870px]:grid-cols-2 gap-2 mt-6">
                {
                  Array(6).fill(0).map((_, i) => (
                    <div
                      key={i}
                      className="transition-default flex items-center px-3 py-2 bg-secondary border border-white/5 rounded-md lg:hover:translate-x-1 lg:hover:border-accent-primary/30"
                    >
                      <span>
                        {t(`about_right_side_card_${i + 1}`)}
                      </span>
                    </div>
                  ))
                }
              </div>

              <div className="transition-default w-full flex flex-wrap gap-5 mt-8 pt-5 border-t border-t-accent-primary/10">
                <div className="transition-default flex flex-col gap-1">
                  <span className="transition-default opacity-60 text-sm">
                    {t("about_right_side_item_4")}
                  </span>

                  <span className="transition-default text-accent-primary max-[500px]:text-sm">
                    {t("about_right_side_item_5")}
                  </span>
                </div>

                <Link
                  href={`mailto:"${formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "")}" <${(process.env.NEXT_PUBLIC_DEVELOPER_EMAIL ?? "").toLowerCase()}>`}
                  className="transition-default flex flex-col gap-1"
                >
                  <span className="transition-default opacity-60 text-sm">
                    Email
                  </span>

                  <span className="transition-default text-accent-primary max-[500px]:text-sm">
                    {process.env.NEXT_PUBLIC_DEVELOPER_EMAIL}
                  </span>
                </Link>
              </div>
            </div>

          </div>
        </AnimatedContent>
      </div>
    </Container>
  );
}
