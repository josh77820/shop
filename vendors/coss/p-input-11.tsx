import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/vendors/coss/ui/input-group";
import { Kbd } from "@/vendors/coss/ui/kbd";

export default function Particle() {
  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Search"
        placeholder="Search…"
        type="search"
      />
      <InputGroupAddon align="inline-end">
        <Kbd>/</Kbd>
      </InputGroupAddon>
    </InputGroup>
  );
}
