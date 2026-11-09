import { ChevronLeftIcon } from "lucide-react";
import { Button } from "@/vendors/coss/ui/button";

export default function Particle() {
  return (
    <Button variant="link">
      <ChevronLeftIcon aria-hidden="true" />
      Go back
    </Button>
  );
}
