import { Checkbox } from "@/vendors/reui/ui/checkbox"
import { Field, FieldLabel } from "@/vendors/reui/ui/field"

export function Pattern() {
  return (
    <Field orientation="horizontal" className="w-auto">
      <Checkbox id="terms" />
      <FieldLabel htmlFor="terms">Basic checkbox</FieldLabel>
    </Field>
  )
}