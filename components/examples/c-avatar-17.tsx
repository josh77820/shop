import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/vendors/reui/ui/avatar"

export function Pattern() {
  return (
    <Avatar>
      <AvatarImage
        src="https://github.com/shadcn.png"
        alt="@shadcn"
        className="grayscale"
      />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  )
}