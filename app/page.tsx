"use client";

import RippleGrid from "@/components/react-bits/background-grid/background";
import { Container } from "@/components/container";
import AnimatedContent from "@/components/react-bits/animated";

export default function Home() {
  return (
    <Container centerX>

      {/* Section 1 */}

      <div className="transition-default relative w-dvw h-150">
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

        <div className="transition-default absolute left-0 top-0 size-full z-1 bg-primary/80">

        </div>
      </div>

      <AnimatedContent
        distance={100}
        direction="vertical"
        duration={0.8}
        ease="power3.out"
        blur={0}
        stagger={0.1}
        threshold={0.1}
      >
        <h2>Ship it before lunch</h2>
        {/* <p>Every child animates in turn.</p> */}
      </AnimatedContent>

      <div className="mb-100"></div>
    </Container>
  );
}
