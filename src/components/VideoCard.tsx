import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { EllipsisVertical } from "lucide-react";
const VideoCard = () => {
  return (
    <Card className="relative  w-full max-w-sm pt-0 overflow-hidden shadow-none border-0 gap-2">
      <div className="w-full rounded-2xl overflow-hidden">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIIY0GdpgmzWADMlwfveWK9irpSlFEHi3fKQ&s"
          alt="Event cover"
          className="w-full"
        />
      </div>
      <CardHeader className="p-0">
        <CardAction>
          <Button variant="ghost" size="icon" className="rounded-full">
            <EllipsisVertical />
          </Button>
        </CardAction>
        <div className="flex gap-2">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-[15px]">Design systems meetup</CardTitle>
            <CardDescription className="text-[12px] flex flex-col ">
              <span>
                A practical talk on component APIs, 
                faster.
              </span>
              <span>5k watching</span>
            </CardDescription>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};
export default VideoCard;
