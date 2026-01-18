import { Button } from "./ui/button";
import { ChevronRight, CircleUserRound, Home, TvMinimalPlay } from "lucide-react";
import { SiYoutubeshorts } from "react-icons/si";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
const Sidebar = () => {
  return (
    <>
      {/* <div className="flex flex-col max-w-max">
        <Button variant={"ghost"} size={"icon-lg"} className="flex flex-col items-center gap-0 h-auto w-auto justify-center px-2 py-5" >
          <Home className="size-5" />
          <span className="text-[10px]">Home</span>
        </Button>
         <Button variant={"ghost"} size={"icon-lg"} className="flex flex-col items-center gap-0 h-auto w-auto justify-center px-2  py-5" >
          <SiYoutubeshorts className="size-5" />
          <span className="text-[10px]">Shorts</span>
        </Button>
         <Button variant={"ghost"} size={"icon-lg"} className="flex flex-col items-center gap-0 h-auto w-auto justify-center px-2  py-5" >
         <TvMinimalPlay className="size-5 rotate-180" />
          <span className="text-[10px]">Subscriptions</span>
        </Button>
         <Button variant={"ghost"} size={"icon-lg"} className="flex flex-col items-center gap-0 h-auto w-auto justify-center px-2  py-5" >
          <CircleUserRound className="size-5" />
          <span className="text-[10px]">You</span>
        </Button>
      </div> */}
      <div className="max-w-max">
        <div className="p-2 flex flex-col">
          <Button variant={"ghost"} className="justify-start">
            <Home /> Home{" "}
          </Button>
          <Button variant={"ghost"} className="justify-start">
            <SiYoutubeshorts /> Shorts{" "}
          </Button>
        </div>
        <Separator />
        <div className="p-2 ">
          <Button variant={"ghost"} className="justify-start items-center text-[15px]">
            Subscriptions
            <ChevronRight className="size-[15px]"/>
          </Button>
          <div className="flex flex-col">
            {Array.from({ length: 6 }).map((_,i) => (
              <Button variant={"ghost"} className="justify-start" >
                <Avatar className="size-6.25" >
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <span className="text-[13px]">Person {i}</span>
              </Button>
            ))}
          </div>
        </div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </>
  );
};

export default Sidebar;
