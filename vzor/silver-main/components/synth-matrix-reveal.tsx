"use client"

import { Background, Column, Heading, MatrixFx, Row, Text } from "@once-ui-system/core"

export default function SynthMatrixReveal() {
  return (
    <Row className="synth-matrix-reveal" fillWidth center padding="24" border="neutral-alpha-weak" radius="l" overflow="hidden">
      <MatrixFx
        className="synth-matrix-reveal-fx"
        position="absolute"
        top="0"
        left="0"
        fill
        trigger="hover"
        size={2}
        spacing={2}
        speed={1.05}
        flicker
        revealFrom="bottom"
        colors={["brand-solid-strong", "accent-solid-medium"]}
        bulge={{ type: "wave", duration: 3, intensity: 8, repeat: false }}
        reducedMotion="auto"
      />
      <Background
        fill
        position="absolute"
        left="0"
        top="0"
        gradient={{ display: true, colorStart: "neutral-background-weak" }}
        pointerEvents="none"
      />
      <Column className="synth-matrix-reveal-copy" gap="8" fill center pointerEvents="none">
        <Text as="p" variant="label-default-s">HOVER TO DECODE</Text>
        <Heading as="p" variant="heading-strong-xl">HUMAN INTENT // SYNTHETIC POSSIBILITY</Heading>
        <Text as="p" variant="body-default-m">Direction · selection · post-production · verification</Text>
      </Column>
    </Row>
  )
}
