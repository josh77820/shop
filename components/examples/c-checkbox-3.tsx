import { Checkbox } from "@/vendors/reui/ui/checkbox"
import { Field, FieldLabel } from "@/vendors/reui/ui/field"

export function Pattern() {
  return (
    <Field orientation="horizontal" className="w-auto" data-invalid>
      <Checkbox id="invalid" aria-invalid />
      <FieldLabel htmlFor="invalid">Invalid checkbox</FieldLabel>
    </Field>
  )
}