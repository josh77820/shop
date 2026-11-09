import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/vendors/coss/ui/input-group";
import { Spinner } from "@/vendors/coss/ui/spinner";

export default function Particle() {
  return (
    <InputGroup>
      <InputGroupInput disabled placeholder="Searching…" type="search" />
      <InputGroupAddon align="inline-end">
        <Spinner />
      </InputGroupAddon>
    </InputGroup>
  );
}
