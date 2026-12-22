import { Img, Section } from "react-email";

export const Header = () => {
    return (
        <Section>
            <Img
                src={process.env.NEXT_PUBLIC_LOGO_URL}
                width="212"
                height="88"
                alt="Logo"
                className="mx-auto size-25"
            />
        </Section>
    );
};