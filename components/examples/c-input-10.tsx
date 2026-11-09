import { Field, FieldLabel } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"

export function Pattern() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="input-demo-number">Number</FieldLabel>
      <Input id="input-demo-number" type="number" placeholder="123" />
    </Field>
  )
}