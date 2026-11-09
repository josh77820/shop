import { Field } from "@/vendors/reui/ui/field"
import {
  InputGroup,
  InputGroupInput,
} from "@/vendors/reui/ui/input-group"

export function Pattern() {
  return (
    <Field className="max-w-xs" data-invalid="true">
      <InputGroup>
        <InputGroupInput placeholder="Invalid field" aria-invalid="true" />
      </InputGroup>
    </Field>
  )
}