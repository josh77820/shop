import { Checkbox } from "@/vendors/coss/ui/checkbox";
import { CheckboxGroup } from "@/vendors/coss/ui/checkbox-group";
import { Label } from "@/vendors/coss/ui/label";

export default function Particle() {
  return (
    <CheckboxGroup aria-label="Select frameworks" defaultValue={["next"]}>
      <Label>
        <Checkbox value="next" />
        Next.js
      </Label>
      <Label>
        <Checkbox disabled value="vite" />
        Vite
      </Label>
      <Label>
        <Checkbox value="astro" />
        Astro
      </Label>
    </CheckboxGroup>
  );
}
