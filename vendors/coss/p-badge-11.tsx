import { CheckIcon } from "lucide-react";
import { Badge } from "@/vendors/coss/ui/badge";

export default function Particle() {
  return (
    <Badge variant="outline">
      <CheckIcon aria-hidden="true" />
      Verified
    </Badge>
  );
}
