import { Field } from "@/vendors/reui/ui/field"
import {
  InputGroup,
  InputGroupInput,
} from "@/vendors/reui/ui/input-group"

export function Pattern() {
  return (
    <Field className="max-w-xs">
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
      </InputGroup>
    </Field>
  )
}