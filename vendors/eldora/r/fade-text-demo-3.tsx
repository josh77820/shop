import { FadeText } from "@/vendors/eldora/r/fade-text"

export default function FadeTextDemo3() {
  return (
    <FadeText
      text="Gracefully descending"
      direction="down"
      staggerDelay={0.3}
    />
  )
}
