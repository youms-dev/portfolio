import Message from "@/components/email/message";
import { EMAIL_REGEX, NAME_REGEX } from "@/constants/regex";
import { brevo } from "@/lib/brevo";
import { ApiErrorResponse } from "@/types/api";
import { greet } from "@/utils/tools";
import { render } from "react-email";

const HEADERS: HeadersInit = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_ORIGIN_ALLOWED!,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
}

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        let name = formData.get("name") as string;
        let email = formData.get("email") as string;
        let subject = formData.get("subject") as string;
        let message = formData.get("message") as string;
        let lng = formData.get("language") as string;

        if (
            !name
            ||
            name.trim().length == 0
            ||
            !email
            ||
            email.trim().length == 0
            ||
            !subject
            ||
            subject.trim().length == 0
            ||
            !message
            ||
            message.trim().length == 0
            ||
            !lng
            ||
            lng.trim().length == 0
        ) {
            return Response.json(
                {
                    message: "Fill out all the field!",
                },
                {
                    headers: HEADERS,
                    status: 400,
                }
            );
        }
        else if (!NAME_REGEX.test(name)) {
            return Response.json(
                {
                    message: "Invalid name format!",
                    form: {
                        field: 1,
                        format: true,
                    }
                } as ApiErrorResponse["data"],
                {
                    headers: HEADERS,
                    status: 400,
                }
            );
        }
        else if (!EMAIL_REGEX.test(email)) {
            return Response.json(
                {
                    message: "Invalid email format!",
                    form: {
                        field: 2,
                        format: true,
                    }
                } as ApiErrorResponse["data"],
                {
                    headers: HEADERS,
                    status: 400,
                }
            );
        }

        name = (name
            .toLowerCase()
            .trim()
            .split(" ")
            .map(l => l.charAt(0).toUpperCase() + l.slice(1).toLowerCase())
            .join(" ")
            .trim()
        );
        email = email.toLowerCase().trim();
        subject = subject.trim().charAt(0).toUpperCase() + subject.trim().slice(1);
        message = message.trim().charAt(0).toUpperCase() + message.trim().slice(1);
        lng = lng == "fr" ? lng : "en";

        const customerMail = await render(Message({
            language: lng as any,
            message: [
                lng == "fr" ? greet() : "Hi there;",
                (lng == "fr" ?
                    `Votre message a bien été envoyé à ${process.env.NEXT_PUBLIC_DEVELOPER_NAME}. Il vous répondra sous peu.`
                    :
                    `Your message has been sent to ${process.env.NEXT_PUBLIC_DEVELOPER_NAME}. You'll receive a response shortly.`
                ),
            ],
        }));

        await brevo.transactionalEmails.sendTransacEmail({
            htmlContent: customerMail,
            subject: lng == "fr" ? "Message reçu" : "Email sent successfully",
            sender: {
                email: "portfolio@youms.site",
                name: process.env.NEXT_PUBLIC_DEVELOPER_NAME,
            },
            to: [
                {
                    email,
                    name,
                },
            ],
        });

        const devMail = await render(Message({
            language: "fr",
            message: [
                `${greet()} ${process.env.NEXT_PUBLIC_DEVELOPER_NAME},`,
                `Un potentiel client du nom de ${name} vient de vous envoyer le message qui suit :`,
                `Nom : ${name}`,
                `Email : ${email}`,
                `Sujet : ${subject}`,
                `${message}`,
            ],
        }));

        await brevo.transactionalEmails.sendTransacEmail({
            htmlContent: devMail,
            subject: `Mail de ${process.env.NEXT_PUBLIC_DEVELOPER_NAME}`,
            sender: {
                email: "portfolio@youms.site",
                name: process.env.NEXT_PUBLIC_DEVELOPER_NAME,
            },
            replyTo: {
                email,
                name,
            },
            to: [
                {
                    email: process.env.NEXT_PUBLIC_DEVELOPER_EMAIL ?? "",
                    name: process.env.NEXT_PUBLIC_DEVELOPER_NAME ?? "",
                },
            ],
        });

        return Response.json(
            {
                res: email,
            },
            {
                headers: HEADERS,
                status: 200,
            }
        );
    }
    catch (e) {
        return Response.json(
            {
                message: "An error occurred!",
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": process.env.NEXT_PUBLIC_ORIGIN_ALLOWED!,
                    "Access-Control-Allow-Methods": "POST, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type",
                },
                status: 500,
            }
        );
    }
}