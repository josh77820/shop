import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/vendors/coss/ui/field";
import { Slider } from "@/vendors/coss/ui/slider";

export default function Particle() {
  return (
    <Field className="items-stretch gap-3">
      <FieldLabel>Country</FieldLabel>
      <Slider defaultValue={50} />
      <FieldDescription>This is an optional field</FieldDescription>
    </Field>
  );
}
