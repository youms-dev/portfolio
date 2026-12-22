import { Container, Link, Text } from "react-email";

interface Props {
    language?: "fr" | "en";
}

const Dashs = () => (Array(10)
    .fill(0)
    .map(() => <>&mdash;&nbsp;</>)
);

export const Footer = ({ language }: Props) => {
    return (
        <Container>
            <Text>
                <Dashs />
            </Text>

            <Text>
                {language == "fr" ? "Cordialement" : "Best regards"},
            </Text>

            <Text>
                {
                    language == "fr" ?
                        "Développeur"
                        :
                        "Developer"
                } :
                &nbsp;
                {process.env.NEXT_PUBLIC_DEVELOPER_NAME}
            </Text>

            <Text>
                Email :
                &nbsp;
                <Link href={`mailto:"${process.env.NEXT_PUBLIC_DEVELOPER_NAME}" <${process.env.NEXT_PUBLIC_DEVELOPER_EMAIL}>`}>
                    {process.env.NEXT_PUBLIC_DEVELOPER_EMAIL}
                </Link>
            </Text>

            <Text>
                {
                    language == "fr" ?
                        "Site web"
                        :
                        "Website"
                } :
                &nbsp;
                <Link href={process.env.NEXT_PUBLIC_ORIGIN_ALLOWED}>
                    {process.env.NEXT_PUBLIC_ORIGIN_ALLOWED}
                </Link>
            </Text>

            <Text>
                Contact :
                &nbsp;
                <Link href={`tel:+${String(process.env.NEXT_PUBLIC_DEVELOPER_PHONE ?? "").trim().replaceAll(" ", "")}`}>
                    {process.env.NEXT_PUBLIC_DEVELOPER_PHONE}
                </Link>
            </Text>

            <Text>
                <Dashs />
            </Text>
        </Container>
    );
};