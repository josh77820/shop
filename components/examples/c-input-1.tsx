import { Field } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"

export function Pattern() {
  return (
    <Field className="max-w-xs">
      <Input id="basic-input" type="text" placeholder="Basic Input" />
    </Field>
  )
}