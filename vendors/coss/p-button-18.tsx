import { Button } from "@/vendors/coss/ui/button";
import { Spinner } from "@/vendors/coss/ui/spinner";

export default function Particle() {
  return (
    <Button disabled>
      <Spinner />
      Loading...
    </Button>
  );
}
