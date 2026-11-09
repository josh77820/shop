import { Field, FieldDescription } from "@/vendors/reui/ui/field"
import { Input } from "@/vendors/reui/ui/input"
import { Label } from "@/vendors/reui/ui/label"

export function Pattern() {
  return (
    <Field className="w-full max-w-xs">
      <div className="flex flex-col gap-1">
        <Label htmlFor="label-helper">API Key</Label>
        <FieldDescription>
          Your secret key for API authentication
        </FieldDescription>
      </div>
      <Input
        id="label-helper"
        placeholder="sk_live_..."
        className="font-mono"
      />
    </Field>
  )
}