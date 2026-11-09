import { Field, FieldLabel } from "@/vendors/reui/ui/field"
import { Switch } from "@/vendors/reui/ui/switch"

export function Pattern() {
  return (
    <div className="flex items-center justify-center">
      <Field orientation="horizontal">
        <Switch id="switch-basic" />
        <FieldLabel htmlFor="switch-basic">Airplane Mode</FieldLabel>
      </Field>
    </div>
  )
}