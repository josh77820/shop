import { Field } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"
import { Label } from "@/vendors/reui/ui/label"

export function Pattern() {
  return (
    <Field className="w-full max-w-xs">
      <Label htmlFor="label-required">
        Email address
        <span className="text-destructive">*</span>
      </Label>
      <Input
        id="label-required"
        type="email"
        placeholder="you@example.com"
        required
      />
    </Field>
  )
}