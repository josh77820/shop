import { Field } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"
import { Label } from "@/vendors/reui/ui/label"

export function Pattern() {
  return (
    <Field data-disabled={true} className="w-full max-w-xs">
      <Label htmlFor="label-demo-disabled">Disabled Field</Label>
      <Input id="label-demo-disabled" placeholder="Disabled input…" disabled />
    </Field>
  )
}