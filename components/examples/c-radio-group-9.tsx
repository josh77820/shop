import { Card } from "@/vendors/reui/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/vendors/reui/ui/field"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/vendors/reui/ui/radio-group"
import { Separator } from "@/vendors/reui/ui/separator"
import { MailIcon, SmartphoneIcon, MessageCircleIcon } from "lucide-react"

export function Pattern() {
  return (
    <Card className="w-full max-w-xs p-0">
      <RadioGroup defaultValue="email">
        <FieldGroup className="gap-0">
          <Field>
            <FieldLabel className="justify-between px-4 py-3">
              <FieldTitle className="flex items-center gap-2">
                <MailIcon aria-hidden="true" className="size-4 opacity-60" />
                Email
              </FieldTitle>
              <RadioGroupItem value="email" id="contact-email" />
            </FieldLabel>
          </Field>
          <Separator />
          <Field>
            <FieldLabel className="justify-between px-4 py-3">
              <FieldTitle className="flex items-center gap-2">
                <SmartphoneIcon aria-hidden="true" className="size-4 opacity-60" />
                Phone
              </FieldTitle>
              <RadioGroupItem value="phone" id="contact-phone" />
            </FieldLabel>
          </Field>
          <Separator />
          <Field>
            <FieldLabel className="justify-between px-4 py-3">
              <FieldTitle className="flex items-center gap-2">
                <MessageCircleIcon aria-hidden="true" className="size-4 opacity-60" />
                Chat
              </FieldTitle>
              <RadioGroupItem value="chat" id="contact-chat" />
            </FieldLabel>
          </Field>
        </FieldGroup>
      </RadioGroup>
    </Card>
  )
}