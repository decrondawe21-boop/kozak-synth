import { Fragment } from "react"

export default function CollectionName({ name }: { name: string }) {
  const segments = name.split("//")

  return segments.map((segment, index) => (
    <Fragment key={`${segment}-${index}`}>
      {segment}
      {index < segments.length - 1 && <>//<wbr /></>}
    </Fragment>
  ))
}
