import { Field, FieldError, FieldLabel } from "@/vendors/coss/ui/field";
import { Input } from "@/vendors/coss/ui/input";

export default function FieldWithErrorDemo() {
  return (
    <Field>
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="Enter your email" type="email" />
      <FieldError>Please enter a valid email address.</FieldError>
    </Field>
  );
}
