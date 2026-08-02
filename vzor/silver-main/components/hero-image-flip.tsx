"use client"

import Image from "next/image"
import { Column } from "@once-ui-system/core/components/Column"
import { FlipFx } from "@once-ui-system/core/components/FlipFx"
import { Text } from "@once-ui-system/core/components/Text"

export default function HeroImageFlip({
  imageAlt = "Černobílá cesta k horám s osobním mottem",
  imageUrl = "/hero-road-meaning.png",
  quote = "Druhou šanci si zaslouží každý.",
  text = "Vize, kreativita a realita nejsou zkratka. Jsou směr, kterým se dá znovu začít.",
  frontLabel = "Click to reveal",
  backLabel = "Personal motto",
}: {
  imageAlt?: string
  imageUrl?: string
  quote?: string
  text?: string
  frontLabel?: string
  backLabel?: string
}) {
  return (
    <FlipFx
      className="hero-image-flip"
      flipDirection="horizontal"
      timing={900}
      front={
        <div className="portrait-flip-face portrait-flip-front">
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 920px) 100vw, 56vw"
          />
          <span>{frontLabel}</span>
        </div>
      }
      back={
        <Column className="portrait-flip-face portrait-flip-back" fill center gap="16">
          <Text as="p" variant="label-default-s">
            {backLabel}
          </Text>
          <Text as="strong" variant="heading-strong-xl">
            {quote}
          </Text>
          <Text as="p" variant="body-default-m" onBackground="neutral-weak">
            {text}
          </Text>
        </Column>
      }
    />
  )
}
