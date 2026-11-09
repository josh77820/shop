import { BoldIcon } from "lucide-react";
import { Toggle } from "@/vendors/coss/ui/toggle";

export default function Particle() {
  return (
    <Toggle aria-label="Toggle bold" variant="outline">
      <BoldIcon />
    </Toggle>
  );
}
