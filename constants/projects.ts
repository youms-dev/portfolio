export type ProjectType = {
    name: string;
    description: {
        en: string;
        fr: string;
    };
    techs: string[];
    links?: {
        demo: string;
        website?: string;
    };
    img: string;
};

export const PROJECTS: ProjectType[] = [
    {
        name: "Taskora",
        description: {
            en: "Taskora is a comprehensive personal productivity and task management platform designed to go beyond traditional to-do list applications. It provides users with a structured environment to plan their activities, organize their schedules, manage priorities, and keep track of their progress. With features such as advanced task scheduling, customizable reminders, organizational folders, calendar-based planning, offline access, and seamless multi-device synchronization, Taskora transforms everyday task management into a more structured and efficient experience. Built with reliability, flexibility, and scalability in mind, it aims to become a central workspace for managing daily activities and personal productivity.",
            fr: "Taskora est une plateforme complète de gestion des tâches et de productivité personnelle, conçue pour aller bien au-delà des applications traditionnelles de listes de tâches (To-Do List). Elle offre un environnement structuré permettant de planifier ses activités, organiser son emploi du temps, gérer ses priorités et suivre sa progression. Grâce à des fonctionnalités telles que la planification avancée des tâches, les rappels personnalisables, les dossiers d'organisation, la planification via un calendrier, l'accès hors ligne et la synchronisation transparente entre plusieurs appareils, Taskora transforme la gestion quotidienne des activités en une expérience plus structurée et efficace. Conçue dans une optique de fiabilité, de flexibilité et d'évolutivité, elle ambitionne de devenir un véritable espace centralisé pour gérer et organiser ses activités quotidiennes.",
        },
        techs: [
            "React native",
            "Expo",
            "NestJS",
            "Supabase",
            "Next.js",
        ],
        links: {
            demo: "https://expo.dev/accounts/youmsx/projects/taskora/builds/feae99de-ca63-42d0-a81e-02530ad947d8",
            website: "https://taskora-apk.vercel.app",
        },
        img: "/img/projects/taskora-logo.webp",
    },
    {
        name: "Student QR",
        description: {
            en: "Student QR is an integrated digital access control and security management solution designed for educational institutions. Going beyond traditional QR code scanning systems, it provides a centralized ecosystem for managing campus access, verifying students' tuition payment status, and supervising security personnel. Through a dedicated mobile application, security guards can instantly identify students and verify their financial eligibility before granting access to campus facilities and examination rooms. A complementary web administration platform enables institutions to manage security personnel, monitor their activity, and maintain control over access authorization processes. Built around a secure backend architecture and a shared database, Student QR combines mobile technology, administrative management, and real-time student verification to enhance institutional security, operational efficiency, and accountability.",
            fr: "Student QR est une solution numérique intégrée de contrôle d'accès et de gestion de la sécurité, conçue pour les établissements d'enseignement supérieur. Allant bien au-delà d'un simple système de scan de QR codes, elle propose un écosystème centralisé permettant de contrôler les accès au campus, de vérifier la situation financière des étudiants et de superviser les agents de sécurité. Grâce à une application mobile dédiée, les vigiles peuvent identifier instantanément les étudiants et vérifier leur éligibilité financière avant de leur autoriser l'accès aux infrastructures de l'établissement et aux salles d'examen. Une plateforme web d'administration complémentaire permet aux établissements de gérer leur personnel de sécurité, de contrôler les comptes des agents et de superviser les opérations. Reposant sur une architecture backend sécurisée et une base de données partagée, Student QR associe technologies mobiles, gestion administrative et vérification instantanée des informations étudiantes afin de renforcer la sécurité institutionnelle, l'efficacité opérationnelle et la responsabilisation du personnel.",
        },
        techs: [
            "React native",
            "Expo",
            "NestJS",
            "Supabase",
            "Next.js",
        ],
        img: "/img/projects/studentqr-logo.webp",
    },
    {
        name: "NALA website",
        description: {
            en: "NALA Website is a web platform developed for NALA Security Consulting, designed to strengthen its digital presence and showcase its activities, services, and expertise in the field of cybersecurity. It provides a centralized space where visitors can discover the company, explore its various areas of expertise, and easily access relevant information and resources. Built to deliver a smooth and intuitive browsing experience, the platform combines a modern interface, a scalable architecture, and a user-centered design. It serves as a comprehensive digital showcase supporting NALA Security Consulting's communication, visibility, and business development.",
            fr: "NALA Website est une plateforme web développée pour NALA Security Consulting, conçue pour renforcer sa présence numérique et valoriser ses activités, ses services et son expertise dans le domaine de la cybersécurité. Elle offre un espace centralisé permettant aux visiteurs de découvrir l'entreprise, d'explorer ses différents domaines d'intervention et d'accéder facilement aux informations et ressources proposées. Pensée pour offrir une expérience de navigation fluide et intuitive, la plateforme allie une interface moderne, une architecture évolutive et une conception orientée utilisateur. Elle constitue une véritable vitrine numérique au service de la communication, de la visibilité et du développement de NALA Security Consulting.",
        },
        techs: [
            "Next.js",
            "Prisma",
            "Supabase",
        ],
        links: {
            demo: "https://nalasecurity.com/en",
        },
        img: "/img/projects/nala-logo.webp",
    },
];