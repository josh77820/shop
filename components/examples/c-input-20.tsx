import { Field, FieldLabel } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"

export function Pattern() {
  return (
    <Field orientation="horizontal" className="w-full max-w-xs">
      <FieldLabel htmlFor="horizontal-name" className="w-24">
        Name
      </FieldLabel>
      <Input id="horizontal-name" placeholder="John Doe" />
    </Field>
  )
}