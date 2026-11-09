import { Button } from "@/vendors/coss/ui/button";
import { Group } from "@/vendors/coss/ui/group";
import { Input } from "@/vendors/coss/ui/input";

export default function Particle() {
  return (
    <Group aria-label="Email subscription" className="gap-2">
      <Input
        aria-label="Email"
        className="flex-1"
        placeholder="you@example.com"
        type="email"
      />
      <div>
        <Button variant="outline">Send</Button>
      </div>
    </Group>
  );
}
