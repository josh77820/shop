import { Button } from "@/vendors/reui/ui/button"
import { CloudDownloadIcon } from "lucide-react"

export function Pattern() {
  return (
    <Button>
      <CloudDownloadIcon aria-hidden="true" />
      Download
    </Button>
  )
}