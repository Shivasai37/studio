"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2 } from "lucide-react";

const formatResumeInputSchema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z.string().email(),
  phone: z.string().min(1, "Phone number is required."),
  linkedin: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
  objective: z.string().min(1, "Objective is required."),
  experiences: z.array(
    z.object({
      title: z.string().min(1, "Title is required."),
      company: z.string().min(1, "Company is required."),
      location: z.string().min(1, "Location is required."),
      startDate: z.string().min(1, "Start date is required."),
      endDate: z.string().optional(),
      description: z.string().min(1, "Description is required."),
    })
  ).min(1, "At least one experience is required."),
  skills: z.array(z.string().min(1, "Skill cannot be empty.")).min(1, "At least one skill is required."),
  education: z.array(
    z.object({
      institution: z.string().min(1, "Institution is required."),
      degree: z.string().min(1, "Degree is required."),
      location: z.string().min(1, "Location is required."),
      startDate: z.string().min(1, "Start date is required."),
      endDate: z.string().min(1, "End date is required."),
      description: z.string().optional(),
    })
  ).min(1, "At least one education entry is required."),
  resumeFormat: z.enum(['Chronological', 'Functional', 'Combination']),
});

type ResumeFormValues = z.infer<typeof formatResumeInputSchema>;

interface ResumeFormProps {
    onSubmit: (data: ResumeFormValues) => void;
    isPending: boolean;
}

export function ResumeForm({ onSubmit, isPending }: ResumeFormProps) {
  const form = useForm<ResumeFormValues>({
    resolver: zodResolver(formatResumeInputSchema),
    defaultValues: {
      name: "Alex Doe",
      email: "alex.doe@example.com",
      phone: "123-456-7890",
      linkedin: "https://www.linkedin.com/in/alex-doe",
      github: "https://github.com/alex-doe",
      objective: "A passionate fresher developer seeking to apply my skills in a challenging environment.",
      experiences: [
        { title: "Software Engineer Intern", company: "Tech Corp", location: "San Francisco, CA", startDate: "June 2023", endDate: "August 2023", description: "- Developed new user-facing features\n- Built reusable components and front-end libraries for future use" }
      ],
      skills: ["JavaScript", "React", "Node.js", "TypeScript"],
      education: [
        { institution: "University of Technology", degree: "B.S. in Computer Science", location: "Techville, USA", startDate: "September 2020", endDate: "May 2024", description: "Relevant Coursework: Data Structures, Algorithms, Web Development." }
      ],
      resumeFormat: "Chronological",
    },
  });

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({ control: form.control, name: "experiences" });
  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({ control: form.control, name: "skills" });
  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control: form.control, name: "education" });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => ( <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="linkedin" render={({ field }) => ( <FormItem><FormLabel>LinkedIn URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="github" render={({ field }) => ( <FormItem><FormLabel>GitHub URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
            </div>
            <FormField control={form.control} name="objective" render={({ field }) => ( <FormItem><FormLabel>Career Objective</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem> )} />
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader><CardTitle>Work Experience</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                {expFields.map((field, index) => (
                    <div key={field.id} className="p-4 border rounded-md relative">
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={form.control} name={`experiences.${index}.title`} render={({ field }) => ( <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name={`experiences.${index}.company`} render={({ field }) => ( <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name={`experiences.${index}.location`} render={({ field }) => ( <FormItem><FormLabel>Location</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name={`experiences.${index}.startDate`} render={({ field }) => ( <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Jan 2022" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name={`experiences.${index}.endDate`} render={({ field }) => ( <FormItem><FormLabel>End Date (optional)</FormLabel><FormControl><Input placeholder="e.g., Dec 2023 or Present" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            </div>
                            <FormField control={form.control} name={`experiences.${index}.description`} render={({ field }) => ( <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem> )} />
                        </div>
                        <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExp(index)}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                ))}
                <Button type="button" variant="outline" onClick={() => appendExp({ title: '', company: '', location: '', startDate: '', endDate: '', description: '' })}><PlusCircle className="mr-2 w-4 h-4"/> Add Experience</Button>
            </CardContent>
        </Card>

        <Card>
            <CardHeader><CardTitle>Education</CardTitle></CardHeader>
            <CardContent className="space-y-6">
                 {eduFields.map((field, index) => (
                    <div key={field.id} className="p-4 border rounded-md relative">
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={form.control} name={`education.${index}.institution`} render={({ field }) => ( <FormItem><FormLabel>Institution</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => ( <FormItem><FormLabel>Degree/Certificate</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name={`education.${index}.location`} render={({ field }) => ( <FormItem><FormLabel>Location</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name={`education.${index}.startDate`} render={({ field }) => ( <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Sep 2020" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name={`education.${index}.endDate`} render={({ field }) => ( <FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., May 2024" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            </div>
                            <FormField control={form.control} name={`education.${index}.description`} render={({ field }) => ( <FormItem><FormLabel>Description (optional)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem> )} />
                        </div>
                        <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEdu(index)}><Trash2 className="w-4 h-4" /></Button>
                    </div>
                ))}
                <Button type="button" variant="outline" onClick={() => appendEdu({ institution: '', degree: '', location: '', startDate: '', endDate: '', description: '' })}><PlusCircle className="mr-2 w-4 h-4"/> Add Education</Button>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader><CardTitle>Skills</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {skillFields.map((field, index) => (
                         <FormField key={field.id} control={form.control} name={`skills.${index}`} render={({ field }) => ( <FormItem><FormControl><div className="relative"><Input {...field} /><Button type="button" variant="ghost" size="icon" className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8" onClick={() => removeSkill(index)}><Trash2 className="w-4 h-4"/></Button></div></FormControl><FormMessage /></FormItem> )} />
                    ))}
                </div>
                 <Button type="button" variant="outline" onClick={() => appendSkill('')}><PlusCircle className="mr-2 w-4 h-4"/> Add Skill</Button>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader><CardTitle>Formatting</CardTitle></CardHeader>
            <CardContent>
                <FormField control={form.control} name="resumeFormat" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Resume Format</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select a format" /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="Chronological">Chronological</SelectItem>
                                <SelectItem value="Functional">Functional</SelectItem>
                                <SelectItem value="Combination">Combination</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
            </CardContent>
        </Card>

        <Button type="submit" disabled={isPending} className="w-full md:w-auto">
          {isPending ? "Generating..." : "Generate Resume"}
        </Button>
      </form>
    </Form>
  );
}
