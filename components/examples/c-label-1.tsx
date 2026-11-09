import { Field } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"
import { Label } from "@/vendors/reui/ui/label"

export function Pattern() {
  return (
    <Field className="w-full max-w-xs">
      <Label htmlFor="label-demo-username">Username</Label>
      <Input id="label-demo-username" placeholder="Enter your username…" />
    </Field>
  )
}