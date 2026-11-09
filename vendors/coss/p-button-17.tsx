import Link from "next/link";
import { Button } from "@/vendors/coss/ui/button";

export default function Particle() {
  return <Button render={<Link href="/" />}>Link</Button>;
}
