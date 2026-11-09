import { Button } from "@/vendors/reui/ui/button"
import { Spinner } from "@/vendors/reui/ui/spinner"

export function Pattern() {
  return (
    <Button disabled>
      <Spinner aria-hidden="true" />
      Please wait
    </Button>
  )
}