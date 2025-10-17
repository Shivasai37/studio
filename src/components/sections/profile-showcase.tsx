import Image from 'next/image';
import Link from 'next/link';
import { Github, Linkedin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileImage = PlaceHolderImages.find(p => p.id === 'profile-pic');

export default function ProfileShowcase() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                Hi, I'm Shivasai
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                A passionate and creative fresher developer, eager to build amazing things and grow my skills in a collaborative environment.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="#contact">
                <Button>Contact Me</Button>
              </Link>
              <Link href="#resume">
                <Button variant="secondary">
                  <Download className="mr-2 h-4 w-4" />
                  View Resume
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-4 pt-4">
                <Link href="#" aria-label="GitHub">
                    <Button variant="outline" size="icon">
                        <Github className="h-5 w-5" />
                    </Button>
                </Link>
                <Link href="#" aria-label="LinkedIn">
                    <Button variant="outline" size="icon">
                        <Linkedin className="h-5 w-5" />
                    </Button>
                </Link>
            </div>
          </div>
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              width={600}
              height={600}
              className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              data-ai-hint={profileImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}
