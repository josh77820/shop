import { Field, FieldError } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"
import { Label } from "@/vendors/reui/ui/label"

export function Pattern() {
  return (
    <Field className="w-full max-w-xs" data-invalid="true">
      <Label htmlFor="label-error">Email</Label>
      <Input
        id="label-error"
        type="email"
        defaultValue="invalid-email"
        aria-invalid="true"
      />
      <FieldError>Please enter a valid email address</FieldError>
    </Field>
  )
}