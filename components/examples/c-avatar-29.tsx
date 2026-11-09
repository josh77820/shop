import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/vendors/reui/ui/avatar';
import { Button } from '@/vendors/reui/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/vendors/reui/ui/tooltip';
import { PlusIcon } from 'lucide-react';

export function Pattern() {
  return (
    <div className="flex gap-2">
      <AvatarGroup>
        <Avatar>
          <AvatarImage src="https://github.com/leerob.png" alt="@leerob" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://github.com/maxleiter.png" alt="@maxleiter" />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://images.unsplash.com/photo-1485893086445-ed75865251e0?w=96&h=96&dpr=2&q=80"
            alt="emma@example.com"
          />
          <AvatarFallback>EW</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+5</AvatarGroupCount>
      </AvatarGroup>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon" className="rounded-full" />}>
          <PlusIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Add user</TooltipContent>
      </Tooltip>
    </div>
  );
}
