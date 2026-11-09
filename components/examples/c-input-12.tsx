import { Field, FieldLabel } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"

export function Pattern() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="input-demo-file">File</FieldLabel>
      <Input id="input-demo-file" type="file" />
    </Field>
  )
}