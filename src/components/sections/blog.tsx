"use client";

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { blogPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Blog() {
  return (
    <section id="blog" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Blog</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Sharing my thoughts, learnings, and experiences in technology.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => {
            const postImage = PlaceHolderImages.find(p => p.id === post.image);
            return (
              <Dialog key={post.id}>
                <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
                  <DialogTrigger asChild>
                    <div className="flex flex-col h-full cursor-pointer">
                      {postImage && (
                        <Image
                          src={postImage.imageUrl}
                          alt={post.title}
                          width={600}
                          height={400}
                          className="aspect-video w-full object-cover"
                          data-ai-hint={postImage.imageHint}
                        />
                      )}
                      <CardHeader>
                        <CardTitle>{post.title}</CardTitle>
                        <CardDescription>{post.excerpt}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <Button variant="link" className="p-0">Read More</Button>
                      </CardContent>
                    </div>
                  </DialogTrigger>
                </Card>
                <DialogContent className="sm:max-w-3xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">{post.title}</DialogTitle>
                  </DialogHeader>
                  {postImage && (
                    <div className="py-4">
                      <Image
                        src={postImage.imageUrl}
                        alt={post.title}
                        width={800}
                        height={400}
                        className="aspect-video w-full rounded-md object-cover"
                        data-ai-hint={postImage.imageHint}
                      />
                    </div>
                  )}
                  <div className="text-sm text-foreground space-y-4">
                    <p>{post.content}</p>
                  </div>
                </DialogContent>
              </Dialog>
            );
          })}
        </div>
      </div>
    </section>
  );
}
