import { Button } from "@/vendors/reui/ui/button"
import {
  ButtonGroup,
  ButtonGroupText,
} from "@/vendors/reui/ui/button-group"
import { UserPlusIcon } from "lucide-react"

export function Pattern() {
  return (
    <ButtonGroup>
      <Button size="sm" variant="outline">
        <UserPlusIcon aria-hidden="true" />
        Follow
      </Button>
      <ButtonGroupText className="text-muted-foreground">
        2.4k followers
      </ButtonGroupText>
    </ButtonGroup>
  )
}