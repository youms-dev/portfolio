"use client";

import { Button } from "@/components/button";
import { Container } from "@/components/container";
import AnimatedContent from "@/components/react-bits/animated";
import RippleGrid from "@/components/react-bits/background";
import DecryptedText from "@/components/react-bits/decrypted-text";
import ReflectiveCard from "@/components/react-bits/reflective-card";
import ShinyText from "@/components/react-bits/shiny-text";
import SpotlightCard from "@/components/react-bits/spotlight-card";
import TextType from "@/components/react-bits/typed-text";
import { EXPERIENCES, ExperienceType } from "@/constants/experiences";
import { PROJECTS, ProjectType } from "@/constants/projects";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/axios";
import { ApiErrorResponse } from "@/types/api";
import { formatString } from "@/utils/tools";
import clsx from "clsx";
import { DotStream } from 'ldrs/react';
import 'ldrs/react/DotStream.css';
import Image from "next/image";
import Link from "next/link";
import { forwardRef, HTMLAttributes, memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaDownload, FaLongArrowAltRight } from "react-icons/fa";
import { FaEnvelopeOpenText, FaPhone } from "react-icons/fa6";
import { GoArrowUpRight } from "react-icons/go";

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
];

const FILTER_TECHS = [
  {
    name: "NestJS",
    category: 2,
    img: "/img/techs/nestjs.webp",
  },
  {
    name: "Laravel",
    category: 2,
    img: "/img/techs/laravel.webp",
  },
  {
    name: "HTML5",
    category: 1,
    img: "/img/techs/html.webp",
  },
  {
    name: "CSS3",
    category: 1,
    img: "/img/techs/css.webp",
  },
  {
    name: "Javascript",
    category: 1,
    img: "/img/techs/javascript.webp",
  },
  {
    name: "Typescript",
    category: 1,
    img: "/img/techs/typescript.webp",
  },
  {
    name: "React",
    category: 1,
    img: "/img/techs/react.webp",
  },
  {
    name: "Next.js",
    category: 1,
    img: "/img/techs/nextjs.webp",
  },
  {
    name: "Tailwind CSS",
    category: 1,
    img: "/img/techs/tailwindcss.webp",
  },
  {
    name: "PHP",
    category: 2,
    img: "/img/techs/php.webp",
  },
  {
    name: "Prisma",
    category: 5,
    img: "/img/techs/prisma.webp",
  },
  {
    name: "TypeORM",
    category: 5,
    img: "/img/techs/typeorm.webp",
  },
  {
    name: "React native",
    category: 3,
    img: "/img/techs/reactnative.webp",
  },
  {
    name: "Expo",
    category: 3,
    img: "/img/techs/expo.webp",
  },
  {
    name: "PostgreSQL",
    category: 4,
    img: "/img/techs/postgresql.webp",
  },
  {
    name: "MySQL",
    category: 4,
    img: "/img/techs/mysql.webp",
  },
  {
    name: "SQLite",
    category: 4,
    img: "/img/techs/sqlite.webp",
  },
  {
    name: "Git",
    category: 5,
    img: "/img/techs/git.webp",
  },
  {
    name: "Github",
    category: 5,
    img: "/img/techs/github.webp",
  },
  {
    name: "Gitlab",
    category: 5,
    img: "/img/techs/gitlab.webp",
  },
  {
    name: "Kotlin",
    category: 3,
    img: "/img/techs/kotlin.webp",
  },
  {
    name: "Spring boot",
    category: 2,
    img: "/img/techs/springboot.webp",
  },
];

interface ProjectCardProps {
  project: ProjectType;
}

const ProjectCard = memo(({ project }: ProjectCardProps) => {
  const { t, i18n } = useTranslation();
  const [expand, setExpand] = useState<boolean>(false);

  return (
    <div className={clsx(
      "group/card",
      "transition-default relative flex flex-col items-center bg-secondary border border-white/10 rounded-2xl py-2 overflow-hidden",
      expand ? "pb-20" : "max-h-100",
    )}>
      <div className={clsx(
        "transition-default absolute w-full flex justify-center px-5 pt-2 pointer-events-none",
        expand ? "h-[30%]" : "h-[50%]",
      )}>
        <div className="transition-default relative size-full">
          <Image
            src={project.img}
            alt={`${project.name} logo`}
            fill
            sizes="(max-width: 800px) 50vw, 100vw"
            loading="eager"
            blurDataURL="/img/logo_blur.webp"
            className="transition-default aspect-video"
          />
        </div>
      </div>

      <div className={clsx(
        "transition-default absolute bottom-0 w-full h-full bg-linear-to-t from-secondary to-secondary/20 z-1 pointer-events-none",
        expand ? "from-70%" : "from-55%",
      )} />

      <div className={clsx(
        "transition-default w-full min-h-full flex flex-col items-center z-2 px-5",
        expand ? "pt-45" : "pt-35",
      )}>
        <div className="transition-default w-full flex justify-end">
          <Link
            href={project.links ? project.links.demo : ""}
            target="blank"
            className={clsx(
              "group",
              "transition-default flex justify-center items-center gap-1 bg-white/90 px-3 py-1 rounded-full shadow-lg shadow-black/30 active:scale-90",
              !project.links?.demo ? "opacity-0 pointer-events-none" : "md:opacity-0 md:translate-y-full md:group-hover/card:opacity-100 md:group-hover/card:translate-y-0",
            )}
          >
            <span className="transition-default text-black font-medium text-sm lg:group-hover:-translate-x-0.5">
              Demo
            </span>

            <GoArrowUpRight className="transition-default text-black lg:group-hover:translate-x-1 lg:group-hover:-translate-y-px" />
          </Link>
        </div>

        <div className="transition-default w-full flex flex-wrap gap-3 mt-3">
          {
            project.techs.map(((tech, i) => {
              return (
                <div
                  key={i}
                  className="transition-default flex justify-center items-center px-3 py-1 bg-tertiary/80 rounded-3xl border border-white/5"
                >
                  <span className="transition-default text-xs font-medium">
                    {tech}
                  </span>
                </div>
              );
            }))
          }
        </div>

        <div className="transition-default w-full flex flex-col gap-3 mt-3">
          <span className="transition-default text-white font-bold">
            {project.name}
          </span>

          <p>
            {project.description[i18n.language == "fr" ? "fr" : "en"]}
          </p>
        </div>

        <div className="transition-default absolute bottom-0 w-full flex justify-end z-1 bg-linear-to-t from-secondary from-40% via-secondary/50 via-80% to-transparent px-3 py-5">
          <Button
            width={80}
            height={25}
            variant={2}
            rounded={9999}
            onClick={() => setExpand(prev => !prev)}
          >
            <span className="transition-default text-black font-medium text-sm">
              {expand ?
                t("projects_item_5")
                :
                t("projects_item_4")
              }
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
});

interface ExperienceCardProps {
  experience: ExperienceType;
  index: number;
}

const ExperienceCard = memo(({ experience: exp, index }: ExperienceCardProps) => {
  const { t, i18n } = useTranslation();
  const lng = useMemo(() => i18n.language == "fr" ? "fr" : "en", [i18n.language]);

  return (
    <div className={clsx(
      "group",
      "transition-default relative flex sm:gap-10 gap-5",
    )}>

      {/* Left side */}

      <div className="transition-default flex flex-col items-center shrink-0">
        <div className="transition-default size-5 border-2 border-accent-primary/50 rounded-full shrink-0 lg:group-hover:bg-accent-primary" />

        <div className={clsx(
          "transition-default w-px h-full rounded-full",
          index <= EXPERIENCES.length - 3 && "bg-accent-primary/50",
          index == EXPERIENCES.length - 2 && "bg-linear-to-b from-accent-primary/40 to-accent-primary/20",
          index == EXPERIENCES.length - 1 && "bg-linear-to-b from-accent-primary/20 to-accent-primary/5",
        )} />
      </div>

      {/* Right side */}

      <div className="transition-default w-full pb-10">
        <div className="transition-default w-full flex flex-col bg-secondary border border-accent-primary/10 rounded-2xl p-5 lg:group-hover:translate-x-2 lg:group-hover:border-accent-primary/30">
          <span className="transition-default flex items-center gap-3 text-xs text-accent-primary font-jet-brains-mono font-medium tracking-widest">
            <span>
              {exp.from[lng]}
            </span>

            <span>
              &mdash;
            </span>

            <span>
              {exp.to[lng]}
            </span>
          </span>

          <span className="transition-default font-jet-brains-mono font-medium text-white/90 mt-5">
            {exp.role[lng]}
          </span>

          <p className="transition-default mt-3 whitespace-pre-line">
            {exp.explanation[lng]}
          </p>
        </div>
      </div>
    </div>
  );
});

interface InputProps extends HTMLAttributes<HTMLInputElement> {
  label: string;
  value: string;
  placeholder: string;
}

const Input = memo(forwardRef(({ label, value, placeholder, ...rest }: InputProps, inputRef) => {
  const ref = useRef<HTMLInputElement>(null);

  const handleRef = useCallback((entry: HTMLInputElement | null) => {
    if (typeof inputRef == "function") {
      inputRef(entry);
    }
    else if (entry && inputRef) {
      inputRef.current = entry;
    }

    ref.current = entry;
  }, [inputRef]);

  return (
    <div className="transition-default w-full flex flex-col items-center gap-2">
      <label className="transition-default self-start">
        {label}
      </label>

      <input
        {...rest}
        ref={handleRef}
        type="text"
        placeholder={placeholder}
        value={value}
        className="transition-default w-full h-12 bg-white/2 border border-accent-primary/10 rounded-xl px-5 text-white/80 caret-accent-primary placeholder:text-accent-primary/30 focus:transition-none focus:outline-1 focus:outline-accent-primary/50"
      />
    </div>
  );
}));

export default function Home() {
  const [firstSectionHeight, setFirstSectionHeight] = useState<number>(0);
  const { t, i18n } = useTranslation();
  const resizeTimeout = useRef<ReturnType<typeof setTimeout>>(null);
  const [repeat, setRepeat] = useState<number>(2);
  const techsResizeTimeout = useRef<ReturnType<typeof setTimeout>>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const methodologyRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<number | null>(null);
  const initialInputsValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
  }
  const [inputsValues, setInputsValues] = useState<typeof initialInputsValues>(initialInputsValues);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const { setToast } = useToast();
  const [loading, setLoading] = useState<boolean>(false);
  const loadingRef = useRef<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);

  const displayedTechs = useMemo(() => {
    if (!activeFilter) return FILTER_TECHS;
    return FILTER_TECHS.filter(t => t.category == activeFilter);
  }, [activeFilter]);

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

  const handleSendMail = useCallback(async () => {
    if (loadingRef.current) return;

    if (inputsValues.name.trim().length == 0) {
      nameRef.current?.focus();
      return;
    }
    else if (inputsValues.email.trim().length == 0) {
      emailRef.current?.focus();
      return;
    }
    else if (inputsValues.subject.trim().length == 0) {
      subjectRef.current?.focus();
      return;
    }
    else if (inputsValues.message.trim().length == 0) {
      messageRef.current?.focus();
      return;
    }

    const formData = new FormData();

    formData.append("name", inputsValues.name.trim());
    formData.append("email", inputsValues.email.trim());
    formData.append("subject", inputsValues.subject.trim());
    formData.append("message", inputsValues.message.trim());
    formData.append("language", i18n.language.toLowerCase());

    try {
      setLoading(true);
      loadingRef.current = true;

      const { data: { res: email } } = await api.post("/send-mail", formData, {
        headers: {
          "Content-Type": "multipart/formData",
        },
      });

      setToast(t("sent_success_item_1"), "success", 5000);
      setToast(t("sent_success_item_2", { email }), "success", 8000);
    }
    catch (e) {
      const { data } = e as ApiErrorResponse;

      if (data.form) {
        const error = data.form;

        if (error.format) {
          if (error.field == 1) setToast(t("name_error_format"), "warning", 3000);
          else if (error.field == 2) setToast(t("email_error_format"), "warning", 3000);
          else {
            setToast(t("error"), "error", 5000);
          }
        }
        else {
          setToast(t("error"), "error", 5000);
        }
      }
      else {
        setToast(t("error"), "error", 5000);
      }
    }
    finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, [setToast, inputsValues, i18n.language]);

  const handleScroll = useCallback((target: number) => {
    const scroll = window.scrollY;
    const top = (() => {
      if (target == 2) {
        return aboutRef.current?.getBoundingClientRect().top ?? 0;
      }
      else if (target == 3) {
        return skillsRef.current?.getBoundingClientRect().top ?? 0;
      }
      else if (target == 4) {
        return projectsRef.current?.getBoundingClientRect().top ?? 0;
      }
      else if (target == 5) {
        return experienceRef.current?.getBoundingClientRect().top ?? 0;
      }
      else if (target == 6) {
        return contactRef.current?.getBoundingClientRect().top ?? 0;
      }
      else {
        return homeRef.current?.getBoundingClientRect().top ?? 0;
      }
    })();

    window.scrollTo({
      top: scroll + top - 100,
      behavior: "smooth",
    });
  }, []);

  const handleDownloadResume = useCallback(async () => {
    const cv = process.env.NEXT_PUBLIC_CV_URL;

    if (!cv) return;

    try {
      setDownloading(true);
      const res = await fetch(cv);;
      const href = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");

      a.href = href;
      a.download = `CV_Youmbi_Le-duc.pdf`;
      a.click();
      URL.revokeObjectURL(href);
    }
    catch {
      setToast(t("error"), "error", 5000);
    }
    finally {
      setDownloading(false);
    }
  }, [setToast, i18n.language]);

  return (
    <Container
      centerX
      refs={{
        homeRef,
        carouselRef,
        aboutRef,
        methodologyRef,
        skillsRef,
        projectsRef,
        experienceRef,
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

        <div className="transition-default min-[1300px]:w-325 w-full min-h-full flex justify-between items-center z-2 md:px-20 px-5 sm:pt-17.5 pt-30">

          {/* Left side */}

          <div className="transition-default min-[1000px]:w-1/2 w-full flex flex-col pb-10">
            <span className="transition-default text-xl">
              {t("home_item_1")}
            </span>

            <div className="transition-default flex flex-wrap gap-5 mt-3">
              <div className="transition-default w-max flex flex-col gap-3">
                <ShinyText
                  text={String(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "").split(" ").shift() ?? ""}
                  color="#c8c2b8"
                  shineColor="#ffffff"
                  speed={2}
                  shineWidth={40}
                  softness={0.8}
                  trigger="loop"
                  delay={0}
                  angle={120}
                  bands={1}
                  glow={0}
                  direction="left"
                  easing="smooth"
                  yoyo
                  followPointer
                  pauseOnHover={false}
                  disabled={false}
                  className="transition-default text-6xl font-bold text-accent-primary font-lobster-two tracking-widest"
                />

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

            <div className="transition-default w-full flex max-[500px]:flex-col flex-wrap items-center gap-5 mt-5">
              <div className="transition-default min-[500px]:w-45 w-full">
                <Button
                  variant={2}
                  width="100%"
                  rounded={9999}
                  onClick={() => handleScroll(4)}
                >
                  <span className="transition-default text-black font-medium">
                    {t("home_item_3")}
                  </span>

                  <FaLongArrowAltRight className="transition-default text-black ml-2 translate-y-[1.5px] lg:group-hover:translate-x-1.5" />
                </Button>
              </div>

              <div className="transition-default min-[500px]:w-40 w-full">
                <Button
                  variant={1}
                  width="100%"
                  rounded={9999}
                  onClick={() => handleScroll(6)}
                >
                  <span className="transition-default text-accent-primary font-medium">
                    {t("home_item_4")}
                  </span>
                </Button>
              </div>

              <button
                onClick={handleDownloadResume}
                disabled={downloading}
                className={clsx(
                  "interactive",
                  "transition-default relative min-[500px]:w-40 w-full h-12 flex justify-center items-center gap-3 shrink-0 rounded-full overflow-hidden",
                  downloading ? "pointer-events-none" : " lg:hover:bg-tertiary lg:hover:gap-5 active:scale-90",
                )}
              >
                {
                  downloading && (
                    <div className="transition-default absolute size-full flex justify-center items-center">
                      <DotStream
                        size="60"
                        speed="2.5"
                        color="var(--accent-primary)"
                      />
                    </div>
                  )
                }

                <div className={clsx(
                  "transition-default size-full flex justify-center items-center gap-3",
                  downloading && "opacity-30",
                )}>
                  <span className="transition-default text-accent-primary font-medium">
                    {t("home_item_5")}
                  </span>
                  <FaDownload className="transition-default text-accent-primary ml-2 translate-y-[1.5px] lg:group-hover:translate-x-1.5" />
                </div>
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

      <div
        ref={carouselRef}
        className={clsx(
          "scrollbar-invisible",
          "transition-default w-full h-20 flex bg-secondary overflow-x-auto overflow-y-hidden border-y border-y-accent-primary/10 pointer-events-none select-none",
        )}
      >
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

      <div
        ref={aboutRef}
        className="transition-default relative w-full flex flex-col items-center mt-20"
      >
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
          className="transition-default relative min-[1300px]:w-325 w-full min-h-full flex flex-col items-center mt-5"
        >
          <div className="transition-default absolute bottom-0 w-full h-0.5 bg-linear-to-r from-transparent from-20% via-accent-primary/20 to-transparent to-80% translate-y-25" />

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex flex-col items-center gap-8 mt-5 px-3"
          >
            <h2 className="transition-default text-[clamp(30px,3.5vw,55px)] text-white/90 font-space-grotesk text-center font-bold">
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

            <span className="transition-default text-lg text-center">
              {t("about_item_3")}
            </span>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.1}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex max-[870px]:flex-col-reverse min-[870px]:justify-between max-[870px]:items-center gap-10 min-[1000px]:px-20 sm:px-10 px-5 min-[870px]:mt-15 mt-10"
          >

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
                    <Link
                      href={`mailto:"${formatString(process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "")}" <${(process.env.NEXT_PUBLIC_DEVELOPER_EMAIL ?? "").toLowerCase()}>`}
                      className="interactive"
                    >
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
                    <Link
                      href={`tel:${(process.env.NEXT_PUBLIC_DEVELOPER_PHONE ?? "").replaceAll(" ", "")}`}
                      className="interactive"
                    >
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

            <AnimatedContent
              distance={100}
              direction="vertical"
              duration={0.2}
              ease="elastic.out(1, 0.5)"
              blur={0}
              stagger={0.2}
              threshold={0.1}
              className="transition-default w-full flex flex-col items-center"
            >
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

              <AnimatedContent
                distance={100}
                direction="vertical"
                duration={0.2}
                ease="elastic.out(1, 0.5)"
                blur={0}
                stagger={0.2}
                threshold={0.1}
                className="transition-default w-full grid min-[900px]:grid-cols-2 min-[400px]:max-[870px]:grid-cols-2 gap-2 mt-6"
              >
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
              </AnimatedContent>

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
                  className={clsx(
                    "interactive",
                    "transition-default flex flex-col gap-1",
                  )}
                >
                  <span className="transition-default opacity-60 text-sm">
                    Email
                  </span>

                  <span className="transition-default text-accent-primary max-[500px]:text-sm">
                    {process.env.NEXT_PUBLIC_DEVELOPER_EMAIL}
                  </span>
                </Link>
              </div>
            </AnimatedContent>

          </AnimatedContent>
        </AnimatedContent>
      </div>

      {/* Section 4 -- Methodology */}

      <div
        ref={methodologyRef}
        className="transition-default w-full flex flex-col items-center mt-45"
      >
        <div className="transition-default max-w-full flex items-center">
          <div className="transition-default w-8 h-px bg-accent-primary/80 shrink-0" />

          <span className="transition-default max-w-[80%] mx-5 text-accent-primary font-rye truncate">
            {t("methodology_item_1")}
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
          className="transition-default relative min-[1300px]:w-325 w-full min-h-full flex flex-col items-center mt-5"
        >
          <div className="transition-default absolute bottom-0 w-full h-0.5 bg-linear-to-r from-transparent from-20% via-accent-primary/20 to-transparent to-80% translate-y-20" />

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex flex-col items-center gap-8 mt-5 px-3"
          >
            <h2 className="transition-default text-[clamp(30px,3.5vw,55px)] text-white/90 font-space-grotesk text-center font-bold">
              <DecryptedText
                text={t("methodology_item_2")}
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

            <span className="transition-default text-lg text-center">
              {t("methodology_item_3")}
            </span>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5 md:px-10 px-5 mt-15"
          >
            {
              Array(4).fill(0).map((_, i) => (
                <div
                  key={i}
                  className="transition-default relative flex flex-col items-center bg-secondary border border-accent-primary/10 p-8 rounded-2xl overflow-x-hidden lg:hover:shadow-lg lg:hover:shadow-black/30 lg:hover:-translate-y-1 lg:hover:border-accent-primary/30 before:transition-default before:absolute before:top-0 before:w-0 before:h-px before:bg-accent-primary/80 lg:hover:before:w-full"
                >
                  <div className="transition-default w-full">
                    <span className="transition-default font-space-grotesk font-extrabold text-5xl opacity-15">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="transition-default w-full mt-4">
                    <span className="transition-default text-white/90 font-space-grotesk font-bold text-lg">
                      {t(`methodology_card_${i + 1}_item_1`)}
                    </span>
                  </div>

                  <div className="transition-default w-full mt-3">
                    <span className="transition-default">
                      {t(`methodology_card_${i + 1}_item_2`)}
                    </span>
                  </div>
                </div>
              ))
            }
          </AnimatedContent>
        </AnimatedContent>
      </div>

      {/* Section 5 -- Skills */}

      <div
        ref={skillsRef}
        className="transition-default w-full flex flex-col items-center mt-35"
      >
        <div className="transition-default max-w-full flex items-center">
          <div className="transition-default w-8 h-px bg-accent-primary/80 shrink-0" />

          <span className="transition-default max-w-[80%] mx-5 text-accent-primary font-rye truncate">
            {t("skills_item_1")}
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
          className="transition-default relative min-[1300px]:w-325 w-full min-h-full flex flex-col items-center mt-5"
        >
          <div className="transition-default absolute bottom-0 w-full h-0.5 bg-linear-to-r from-transparent from-20% via-accent-primary/20 to-transparent to-80% translate-y-20" />

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex flex-col items-center gap-4 mt-5 px-3"
          >
            <h2 className="transition-default text-[clamp(30px,3.5vw,55px)] text-white/90 font-space-grotesk text-center font-bold">
              <DecryptedText
                text={t("skills_item_2")}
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

            <span className="transition-default text-lg text-center">
              {t("skills_item_3")}
            </span>
          </AnimatedContent>

          <div className="transition-default sticky top-15 w-full flex justify-center items-center sm:px-8 px-5 py-7 z-10">
            <div className={clsx(
              "scrollbar-invisible",
              "transition-default flex items-center gap-5 px-3 overflow-x-auto bg-primary py-2 rounded-full",
            )}>
              {
                Array(6).fill(0).map((_, i) => {
                  const active = activeFilter == i || (!activeFilter && i == 0);

                  return (
                    <button
                      key={i}
                      onClick={() => setActiveFilter(i == 0 ? null : i)}
                      className={clsx(
                        "group interactive",
                        "transition-default min-w-20 flex justify-center items-center px-3 py-2 border border-accent-primary/10 rounded-2xl shrink-0 cursor-pointer hover:border-accent-primary/20 active:scale-90",
                        active && "bg-white/90",
                      )}
                    >
                      <span className={clsx(
                        "transition-default text-sm",
                        active ? "text-black font-bold" : "group-hover:text-accent-primary",
                      )}>
                        {t(`skills_filter_item_${i + 1}`)}
                      </span>
                    </button>
                  )
                })
              }
            </div>
          </div>

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-5 md:px-10 px-5 mt-5"
          >
            {
              displayedTechs.map((tech, i) => (
                <SpotlightCard
                  key={i}
                  theme="dark"
                  spotlightColor="var(--accent-primary)"
                  intensity={0.15}
                  spotlightSize={240}
                  softness={0.7}
                  shape="circle"
                  borderGlow={0.6}
                  proximity={80}
                  smoothing={0.3}
                  grain={0}
                  ambient={false}
                  flare
                  className={clsx(
                    "group",
                    "transition-default flex flex-col gap-3 items-center bg-secondary border border-accent-primary/10 p-8 rounded-2xl lg:hover:shadow-lg lg:hover:shadow-black/30 lg:hover:-translate-y-1 lg:hover:border-accent-primary/30",
                  )}
                >
                  <Image
                    src={tech.img}
                    alt={`${tech.name} logo`}
                    width={100}
                    height={100}
                    loading="eager"
                    className="transition-default size-10 object-contain lg:group-hover:rotate-10 lg:group-hover:-translate-y-1"
                  />

                  <span className="transition-default text-white/90 font-space-grotesk font-bold text-center">
                    {tech.name}
                  </span>
                </SpotlightCard>
              ))
            }
          </AnimatedContent>
        </AnimatedContent>
      </div>

      {/* Section 6 -- Random section */}

      <div className="transition-default w-full flex flex-col items-center mt-50 px-5">
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.2}
          ease="elastic.out(1, 0.5)"
          blur={0}
          stagger={0.1}
          threshold={0.1}
          className="transition-default relative min-[1300px]:w-325 md:max-w-200 w-full min-h-full flex flex-col items-center gap-5 bg-secondary border border-accent-primary/10 rounded-2xl p-10"
        >
          <h2 className="transition-default text-white/90 font-bold text-[clamp(20px,2.5vw,45px)] font-space-grotesk text-center">
            {t("random_section_item_1")}
          </h2>

          <span className="transition-default text-center">
            {t("random_section_item_2")}
          </span>

          <div className="transition-default max-w-full flex flex-wrap justify-center gap-5">
            <Button
              variant={2}
              width={200}
              height={50}
              rounded={9999}
              onClick={() => handleScroll(6)}
            >
              <span className="transition-default truncate text-black font-medium">
                {t("random_section_item_3")}
              </span>

              <FaLongArrowAltRight className="transition-default text-black translate-y-px ml-2" />
            </Button>

            <Button
              width={180}
              height={50}
              rounded={9999}
              onClick={() => window.open(`mailto:"${process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? ""}" <${process.env.NEXT_PUBLIC_DEVELOPER_EMAIL ?? ""}>`)}
            >
              <span className="transition-default truncate font-medium text-accent-primary">
                {t("random_section_item_4")}
              </span>
            </Button>
          </div>
        </AnimatedContent>
      </div>

      {/* Section 7 -- Projects */}

      <div
        ref={projectsRef}
        className="transition-default w-full flex flex-col items-center mt-35"
      >
        <div className="transition-default max-w-full flex items-center">
          <div className="transition-default w-8 h-px bg-accent-primary/80 shrink-0" />

          <span className="transition-default max-w-[80%] mx-5 text-accent-primary font-rye truncate">
            {t("projects_item_1")}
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
          className="transition-default relative min-[1300px]:w-325 w-full min-h-full flex flex-col items-center mt-5"
        >
          <div className="transition-default absolute bottom-0 w-full h-0.5 bg-linear-to-r from-transparent from-20% via-accent-primary/20 to-transparent to-80% translate-y-20" />

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex flex-col items-center gap-4 mt-5 px-3"
          >
            <h2 className="transition-default text-[clamp(30px,3.5vw,55px)] text-white/90 font-space-grotesk text-center font-bold">
              <DecryptedText
                text={t("projects_item_2")}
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

            <span className="transition-default text-lg text-center">
              {t("projects_item_3")}
            </span>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 md:px-10 px-5 mt-15"
          >
            {
              PROJECTS.map((project, i) => {
                return (
                  <ProjectCard
                    key={i}
                    project={project}
                  />
                )
              })
            }
          </AnimatedContent>
        </AnimatedContent>
      </div>

      {/* Section 8 -- Experience */}

      <div
        ref={experienceRef}
        className="transition-default w-full flex flex-col items-center mt-35"
      >
        <div className="transition-default max-w-full flex items-center">
          <div className="transition-default w-8 h-px bg-accent-primary/80 shrink-0" />

          <span className="transition-default max-w-[80%] mx-5 text-accent-primary font-rye truncate">
            {t("experience_item_1")}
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
          className="transition-default relative min-[1300px]:w-325 w-full min-h-full flex flex-col items-center mt-5"
        >
          <div className="transition-default absolute bottom-0 w-full h-0.5 bg-linear-to-r from-transparent from-20% via-accent-primary/20 to-transparent to-80% translate-y-10" />

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex flex-col items-center gap-4 mt-5 px-3"
          >
            <h2 className="transition-default text-[clamp(30px,3.5vw,55px)] text-white/90 font-space-grotesk text-center font-bold">
              <DecryptedText
                text={t("experience_item_2")}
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

            <span className="transition-default text-lg text-center">
              {t("experience_item_3")}
            </span>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex flex-col xl:px-50 lg:px-30 sm:px-15 px-5 mt-15"
          >
            {
              EXPERIENCES.map((exp, i) => {
                return (
                  <ExperienceCard
                    key={i}
                    experience={exp}
                    index={i}
                  />
                )
              })
            }
          </AnimatedContent>
        </AnimatedContent>
      </div>

      {/* Section 9 -- Contact */}

      <div
        ref={contactRef}
        className="transition-default w-full flex flex-col items-center mt-25"
      >
        <div className="transition-default max-w-full flex items-center">
          <div className="transition-default w-8 h-px bg-accent-primary/80 shrink-0" />

          <span className="transition-default max-w-[80%] mx-5 text-accent-primary font-rye truncate">
            {t("contact_item_1")}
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
          className="transition-default relative min-[1300px]:w-325 w-full min-h-full flex flex-col items-center mt-5"
        >
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex flex-col items-center gap-4 mt-5 px-3"
          >
            <h2 className="transition-default text-[clamp(30px,3.5vw,55px)] text-white/90 font-space-grotesk text-center font-bold">
              <DecryptedText
                text={t("contact_item_2")}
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

            <span className="transition-default text-lg text-center">
              {t("contact_item_3")}
            </span>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.2}
            ease="elastic.out(1, 0.5)"
            blur={0}
            stagger={0.2}
            threshold={0.1}
            className="transition-default w-full flex max-[900px]:flex-col max-[900px]:items-center gap-10 lg:px-30 md:px-15 px-5 mt-15"
          >

            {/* Left side */}

            <div className="transition-default min-[500px]:w-90 w-full h-max flex flex-col bg-secondary border border-white/5 rounded-2xl px-5 py-10 shrink-0 min-[500px]:max-[900px]:self-start">
              <h4 className="transition-default text-white/90 font-bold self-start text-xl">
                {t("contact_left_side_item_1")}
              </h4>

              <span className="transition-default mt-4">
                {t("contact_left_side_item_2")}
              </span>

              <div className="transition-default w-full flex flex-col items-center gap-5 mt-5">
                <div className="transition-default w-full flex items-center gap-3">
                  <div className="transition-default size-10 flex justify-center items-center bg-secondary rounded-lg border border-white/5">
                    <FaEnvelopeOpenText className="transition-default shrink-0 text-white/80" />
                  </div>

                  <div className="transition-default flex flex-col">
                    <span className="transition-default text-sm">
                      Email
                    </span>

                    <Link
                      href={`mailto:"${process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? ""}" <${process.env.NEXT_PUBLIC_DEVELOPER_EMAIL ?? ""}>`}
                      className={clsx(
                        "interactive",
                        "transition-default text-accent-primary",
                      )}
                    >
                      {process.env.NEXT_PUBLIC_DEVELOPER_EMAIL}
                    </Link>
                  </div>
                </div>

                <div className="transition-default w-full flex items-center gap-3">
                  <div className="transition-default size-10 flex justify-center items-center bg-secondary rounded-lg border border-white/5">
                    <FaPhone className="transition-default shrink-0 text-white/80" />
                  </div>

                  <div className="transition-default flex flex-col">
                    <span className="transition-default text-sm">
                      {t("contact_left_side_item_3")}
                    </span>

                    <Link
                      href={`tel:${String(process.env.NEXT_PUBLIC_DEVELOPER_PHONE ?? "").replaceAll(" ", "")}`}
                      className={clsx(
                        "interactive",
                        "transition-default text-accent-primary",
                      )}
                    >
                      {process.env.NEXT_PUBLIC_DEVELOPER_PHONE}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMail();
              }}
              className="transition-default min-[600px]:max-[900px]:w-120 w-full flex flex-col items-center gap-5 px-5 py-10 bg-secondary border border-accent-primary/10 rounded-2xl"
            >
              <div className="transition-default w-full flex max-sm:flex-col items-center gap-5">
                <div className="transition-default sm:w-1/2 w-full">
                  <Input
                    ref={nameRef}
                    label={t("contact_form_item_1")}
                    placeholder="John doe"
                    value={inputsValues.name}
                    onChange={(e) => setInputsValues(prev => ({
                      ...prev,
                      name: e.target.value,
                    }))}
                  />
                </div>

                <div className="transition-default sm:w-1/2 w-full">
                  <Input
                    ref={emailRef}
                    label={t("contact_form_item_2")}
                    autoCapitalize="off"
                    placeholder="email@example.com"
                    value={inputsValues.email}
                    onChange={(e) => setInputsValues(prev => ({
                      ...prev,
                      email: e.target.value,
                    }))}
                  />
                </div>
              </div>

              <div className="transition-default w-full">
                <Input
                  ref={subjectRef}
                  label={t("contact_form_item_3")}
                  placeholder={t("contact_form_item_6")}
                  value={inputsValues.subject}
                  onChange={(e) => setInputsValues(prev => ({
                    ...prev,
                    subject: e.target.value,
                  }))}
                />
              </div>

              <div className="transition-default w-full flex flex-col items-center gap-1">
                <label className="transition-default self-start">
                  {t("contact_form_item_4")}
                </label>

                <textarea
                  ref={messageRef}
                  placeholder={t("contact_form_item_7")}
                  value={inputsValues.message}
                  onChange={(e) => setInputsValues(prev => ({
                    ...prev,
                    message: e.target.value,
                  }))}
                  className="transition-default w-full min-h-30 max-h-50 bg-white/2 border border-accent-primary/10 rounded-xl px-5 py-3 text-white/80 caret-accent-primary placeholder:text-accent-primary/30 focus:transition-none focus:outline-1 focus:outline-accent-primary/50"
                />
              </div>

              <div className="transition-default w-full flex justify-center px-5 mt-5">
                <Button
                  type="submit"
                  variant={2}
                  width="100%"
                  rounded={9999}
                  loading={loading}
                >
                  <span className="transition-default text-black font-bold">
                    {t("contact_form_item_5")}
                  </span>
                </Button>
              </div>
            </form>
          </AnimatedContent>
        </AnimatedContent>
      </div>
    </Container>
  );
}
