"use client";

import { useEffect, useState } from 'react';
import { Code, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Code className="hidden h-6 w-6 md:block text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            &copy; {year} Fresh Forward. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
            <Link href="#" aria-label="GitHub">
                <Button variant="ghost" size="icon">
                    <Github className="h-5 w-5" />
                </Button>
            </Link>
            <Link href="#" aria-label="LinkedIn">
                <Button variant="ghost" size="icon">
                    <Linkedin className="h-5 w-5" />
                </Button>
            </Link>
        </div>
      </div>
    </footer>
  );
}
