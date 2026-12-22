import { ReactNode } from "react";
import { pixelBasedPreset, Tailwind } from "react-email";

interface Props {
    children: ReactNode;
}

export const Base = ({ children }: Props) => {
    return (
        <Tailwind
            config={{
                presets: [pixelBasedPreset],
                theme: {
                    extend: {
                        colors: {
                            offwhite: '#fafbfb',
                        },
                        spacing: {
                            0: '0px',
                            20: '20px',
                            45: '45px',
                        },
                    },
                },
            }}
        >
            {children}
        </Tailwind>
    );
};