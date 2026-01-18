import { Bell, Menu, Plus } from "lucide-react";
import { SearchBox } from "./ui/search-box";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "./ui/badge";
const Navbar = () => {
  return (
    <>
      <nav className="flex items-center justify-between mx-5 py-2.5">
        <div className="flex gap-5 items-center">
          <div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Submit"
              className=" relative"
            >
              <Menu  className="size-[20px]"/>
            </Button>
          </div>
          <div>
            <img src="./vite.svg" alt="logo" />
          </div>
        </div>
        <div>
          <SearchBox />
        </div>
        <div className="flex gap-5 items-center">
          <div>
            <Button variant="outline" size="sm">
              <Plus /> Create
            </Button>
          </div>
          <div>
            <Button
              variant="outline"
              size="icon"
              aria-label="Submit"
              className="rounded-full relative"
            >
              <Bell />
              <Badge
                className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums absolute top-[-5px] right-[-5px] "
                variant="destructive"
              >
                99
              </Badge>
            </Button>
          </div>
          <div>
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
