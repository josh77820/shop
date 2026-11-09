"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/vendors/coss/ui/field";
import { Textarea } from "@/vendors/coss/ui/textarea";

export default function Particle() {
  return (
    <Field>
      <FieldLabel>Bio</FieldLabel>
      <Textarea maxLength={500} placeholder="Tell us about yourself…" />
      <FieldDescription>
        Write a short bio. Maximum 500 characters.
      </FieldDescription>
    </Field>
  );
}
