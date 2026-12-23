"use client";

import i18n from "@/lib/i18n";
import { createContext, ReactNode, useCallback, useContext, useEffect } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";

const Context = createContext<{
    changeLanguage: (value: "fr" | "en") => void;
}>({
    changeLanguage: () => { },
});

interface Props {
    children: ReactNode;
}

export const LanguageProvider = ({ children }: Props) => {
    const { i18n: lng } = useTranslation();

    const changeLanguage = useCallback((value: "fr" | "en") => {
        lng.changeLanguage(value);
    }, []);

    useEffect(() => {
        const l = navigator.language.split("-").shift() ?? "en";
        let timeout: ReturnType<typeof setTimeout> | null = null;

        timeout = setTimeout(() => {
            lng.changeLanguage(l == "fr" ? "fr" : "en");
        }, 500);

        return () => timeout && clearTimeout(timeout);
    }, []);

    return (
        <I18nextProvider i18n={i18n}>
            <Context.Provider value={{
                changeLanguage,
            }}>
                {children}
            </Context.Provider>
        </I18nextProvider>
    )
}

export const useLanguage = () => useContext(Context);