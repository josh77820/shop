import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/vendors/coss/ui/field";
import { Input } from "@/vendors/coss/ui/input";

export default function Particle() {
  return (
    <Field>
      <FieldLabel>Name</FieldLabel>
      <Input placeholder="Enter your name" type="text" />
      <FieldDescription>Visible on your profile</FieldDescription>
    </Field>
  );
}
