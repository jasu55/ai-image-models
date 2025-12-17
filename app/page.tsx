"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";

import {
  DropdownMenu,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import ImageToText from "@/components/home/imageToText";
import TextToText from "@/components/home/textToText";

export function Project() {
  const [text, setText] = useState("");
  const [resdata, setResdata] = useState("");

  const HandleOnPost = async () => {
    const response = await fetch("/api/chatbot", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });
    console.log({ response });
    const data = await response.json();
    console.log({ data });
    setResdata(data.text);
  };
  return (
    <div className="mt-10">
      <h5 className="text-2xl font-bold  py-5 border-b-2 border-t-2 pl-20 border-gray-300">
        AI tools
      </h5>

      <div className="flex w-[580px] h-fit max-w-sm flex-col gap-6 ml-100 mt-20">
        <Tabs defaultValue="Image analysis">
          <TabsList>
            <TabsTrigger value="Image analysis">Image analysis</TabsTrigger>
            <TabsTrigger value="ingredient recognition">
              Ingredient recognition
            </TabsTrigger>
            <TabsTrigger value="Image creator">Image creator</TabsTrigger>
          </TabsList>

          <TabsContent value="Image analysis" className="w-[580px]">
            <ImageToText />
          </TabsContent>
          <TabsContent value="ingredient recognition" className="w-[580px]">
            <TextToText />
          </TabsContent>
          <TabsContent
            value="Image creator"
            className="w-[580px]"
          ></TabsContent>
        </Tabs>
      </div>

      <div className="fixed bottom-8 right-8 flex flex-col gap-4">
        <Drawer direction="right">
          <DrawerTrigger>
            <img src="/Button.svg"></img>
          </DrawerTrigger>
          <DrawerContent className="h-100 w-100">
            <DrawerHeader>
              <DrawerTitle>Are you absolutely sure?</DrawerTitle>
              <DrawerDescription>
                <div className="text-4xl ">{resdata}</div>
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <div className="flex items-center">
                <Input
                  type="text"
                  className="border w-70 border-black "
                  onChange={(e) => setText(e.target.value)}
                />
                <Button onClick={HandleOnPost}>Messageiig ilgeeh</Button>
              </div>

              <DrawerClose>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <DropdownMenu>
          <DropdownMenuContent
            className="w-56"
            align="start"
          ></DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default Project;
