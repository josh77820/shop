import { Field, FieldLabel } from "@/vendors/coss/ui/field";
import { Switch } from "@/vendors/coss/ui/switch";

export default function Particle() {
  return (
    <Field>
      <FieldLabel>
        <Switch />
        Email notifications
      </FieldLabel>
    </Field>
  );
}
