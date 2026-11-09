import { Checkbox } from "@/vendors/coss/ui/checkbox";
import { Label } from "@/vendors/coss/ui/label";

export default function Particle() {
  return (
    <Label>
      <Checkbox defaultChecked disabled />
      Accept terms and conditions
    </Label>
  );
}
