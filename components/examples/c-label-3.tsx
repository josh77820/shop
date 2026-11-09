import { Field } from "@/vendors/reui/ui/field"
import { Label } from "@/vendors/reui/ui/label"
import { Textarea } from "@/vendors/reui/ui/textarea"

export function Pattern() {
  return (
    <Field className="w-full max-w-xs">
      <Label htmlFor="label-demo-message">Message</Label>
      <Textarea id="label-demo-message" placeholder="Type your message here…" />
    </Field>
  )
}