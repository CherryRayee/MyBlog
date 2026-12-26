/*
 * @Description: Rui's codes.
 * @Author: Qian Rui rqian20@fudan.edu.cn
 * @version: 1.0
 * @Date: 2025-09-25 09:26:25
 * @LastEditors: Qian Rui rqian20@fudan.edu.cn
 * @LastEditTime: 2025-09-25 19:20:45
 */
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import siteMetadata, { defaultAuthor } from "@/lib/metadata";
import { projects } from "@/lib/projects-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type CardProps = React.ComponentProps<typeof Card>;

export function Sidebar({ className, ...props }: CardProps) {
  return (
    <>
      <Card className={cn("mb-4", className)} {...props}>
        <CardHeader>
          <CardTitle>Where am I currently?</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex items-center rounded-md pl-2 hover:bg-background/40 hover:backdrop-blur-lg">
            <MapPin />
            <p className="ml-2 mr-auto text-sm font-medium leading-none">{defaultAuthor.location.city}</p>
            <Image
              src={defaultAuthor.location.media}
              alt="Los Angeles"
              width={56}
              height={56}
              className="h-16 w-16 rounded-md object-cover"
            />
          </div>
        </CardContent>
        <Separator />
        <CardFooter>
          <Button variant="ghost" className="w-full" disabled>
            Fantastic dreaming diaries <ArrowRight className="mr-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
      <Card className={cn(className)} {...props}>
        <CardHeader>
          <CardTitle>What am I working on?</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          {projects.slice(0, siteMetadata.projectsOnHomePage).map((project) => (
            <a
              href={`/projects#${project.id}`}
              key={project.id}
              className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-background/40 hover:backdrop-blur-lg"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
              <span className="mr-auto text-sm font-medium">{project.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </a>
          ))}
        </CardContent>
        <Separator />
        <CardFooter>
          <Button variant="ghost" className="w-full" asChild>
            <Link href="/projects">
              All projects <ArrowRight className="mr-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}
