import { Button } from "@/vendors/coss/ui/button";
import { Group, GroupSeparator } from "@/vendors/coss/ui/group";
import { Input } from "@/vendors/coss/ui/input";

export default function Particle() {
  return (
    <Group aria-label="Email subscription">
      <Input aria-label="Email" placeholder="Email" type="email" />
      <GroupSeparator />
      <Button variant="outline">Subscribe</Button>
    </Group>
  );
}
