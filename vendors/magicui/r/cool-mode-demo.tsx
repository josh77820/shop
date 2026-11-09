import { Button } from "@/vendors/reui/ui/button"
import { CoolMode } from "@/vendors/magicui/r/cool-mode"

export default function CoolModeDemo() {
  return (
    <div className="relative justify-center">
      <CoolMode>
        <Button>Click Me!</Button>
      </CoolMode>
    </div>
  )
}
