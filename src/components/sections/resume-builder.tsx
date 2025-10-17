"use client";

import { useState, useTransition } from 'react';
import { ResumeForm } from '@/components/resume-form';
import { generateResumeAction } from '@/lib/actions';
import type { FormatResumeInput } from '@/ai/flows/resume-formatting';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Download } from 'lucide-react';

export default function ResumeBuilder() {
  const [isPending, startTransition] = useTransition();
  const [formattedResume, setFormattedResume] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFormSubmit = (data: FormatResumeInput) => {
    startTransition(async () => {
      const result = await generateResumeAction(data);
      if (result.success && result.data) {
        setFormattedResume(result.data);
        toast({ title: 'Success', description: 'Your resume has been generated!' });
      } else {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      }
    });
  };

  const handleCopyToClipboard = () => {
    if (formattedResume) {
      navigator.clipboard.writeText(formattedResume);
      toast({ title: 'Copied!', description: 'Resume content copied to clipboard.' });
    }
  };

  const handleDownload = () => {
    if (formattedResume) {
        const blob = new Blob([formattedResume], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'resume.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
  };

  return (
    <section id="resume" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">AI Resume Builder</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Fill in your details, and let our AI format a professional resume for you.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
                <h3 className="text-2xl font-semibold mb-6">Enter Your Information</h3>
                <ResumeForm onSubmit={handleFormSubmit} isPending={isPending} />
            </div>

            <div>
                <h3 className="text-2xl font-semibold mb-6">Generated Resume</h3>
                <Card className="min-h-[500px]">
                    <CardHeader>
                        <CardTitle>Your Formatted Resume</CardTitle>
                        {formattedResume && (
                            <div className="flex gap-2 pt-2">
                                <Button variant="outline" size="sm" onClick={handleCopyToClipboard}>
                                    <Copy className="mr-2 h-4 w-4" /> Copy
                                </Button>
                                <Button variant="outline" size="sm" onClick={handleDownload}>
                                    <Download className="mr-2 h-4 w-4" /> Download
                                </Button>
                            </div>
                        )}
                    </CardHeader>
                    <CardContent>
                        {isPending ? (
                            <div className="flex items-center justify-center h-full min-h-[300px]">
                                <p className="text-muted-foreground">Generating your resume...</p>
                            </div>
                        ) : formattedResume ? (
                            <pre className="whitespace-pre-wrap font-sans text-sm bg-secondary p-4 rounded-md">
                                {formattedResume}
                            </pre>
                        ) : (
                            <div className="flex items-center justify-center h-full min-h-[300px]">
                                <p className="text-muted-foreground">Your generated resume will appear here.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </section>
  );
}
