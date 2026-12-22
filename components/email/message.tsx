import { Body, Container, Head, Html, Section, Text } from 'react-email';
import { Base } from './components/base';
import { Footer } from './components/footer';
import { Header } from './components/header';

interface MessageMailProps {
  language?: "fr" | "en";
  message: string[] | string;
}

export const Message = ({ language, message = [] }: MessageMailProps) => (
  <Html>
    <Head />

    <Base>
      <Body className="bg-white font-sans">
        <Container className="mx-auto mt-5 max-w-125 rounded-[5px] border border-[#eee] bg-white py-17 pb-10 px-3">
          <Header />

          {
            typeof message == "string" ?
              (
                <Text className="">
                  {message}
                </Text>
              )
              :
              (
                <Section>
                  {
                    message.map((m, i) => (
                      <Text key={i}>
                        {m}
                      </Text>
                    ))
                  }
                </Section>
              )
          }

          <Footer language={language} />
        </Container>
      </Body>
    </Base>
  </Html>
);

export default Message;