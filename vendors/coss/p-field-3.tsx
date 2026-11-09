import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/vendors/coss/ui/field";
import { Input } from "@/vendors/coss/ui/input";

export default function Particle() {
  return (
    <Field disabled>
      <FieldLabel>Email</FieldLabel>
      <Input disabled placeholder="Enter your email" type="email" />
      <FieldDescription>This field is currently disabled.</FieldDescription>
    </Field>
  );
}
