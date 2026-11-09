import { Button } from "@/vendors/reui/ui/button"
import { ButtonGroup } from "@/vendors/reui/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/vendors/reui/ui/dropdown-menu"
import { Input } from "@/vendors/reui/ui/input"
import { ListFilterIcon, ChevronDownIcon, XIcon } from "lucide-react"

export function Pattern() {
  return (
    <ButtonGroup className="max-w-xs">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" aria-label="Filter">
              <ListFilterIcon aria-hidden="true" />
              Filter
              <ChevronDownIcon aria-hidden="true" />
            </Button>
          }
        />
        <DropdownMenuContent align="start" className="w-40">
          <DropdownMenuItem>All Records</DropdownMenuItem>
          <DropdownMenuItem>Recent</DropdownMenuItem>
          <DropdownMenuItem>Archived</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Input placeholder="Filter records..." />
      <Button variant="outline" size="icon">
        <XIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  )
}