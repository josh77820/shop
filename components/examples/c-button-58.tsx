import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/vendors/reui/ui/avatar"
import { Button } from "@/vendors/reui/ui/button"

export function Pattern() {
  return (
    <Button variant="outline" size="sm">
      <Avatar className="size-5">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CH</AvatarFallback>
      </Avatar>
      <span className="text-xs">@shadcn</span>
    </Button>
  )
}