import { Checkbox } from "@/vendors/coss/ui/checkbox";
import { Field, FieldLabel } from "@/vendors/coss/ui/field";

export default function Particle() {
  return (
    <Field>
      <FieldLabel>
        <Checkbox />
        Accept terms and conditions
      </FieldLabel>
    </Field>
  );
}
