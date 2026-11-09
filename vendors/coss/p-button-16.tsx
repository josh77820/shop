import { DownloadIcon } from "lucide-react";
import { Button } from "@/vendors/coss/ui/button";

export default function Particle() {
  return (
    <Button>
      <DownloadIcon aria-hidden="true" />
      Download
    </Button>
  );
}
