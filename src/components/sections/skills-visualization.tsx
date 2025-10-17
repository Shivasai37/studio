"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { skills } from "@/lib/data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const chartConfig = {
  proficiency: {
    label: "Proficiency",
    color: "hsl(var(--primary))",
  },
}

export default function SkillsVisualization() {
  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Skills</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A visual representation of my proficiency in various technologies.
            </p>
          </div>
        </div>
        <Tabs defaultValue={skills[0].category} className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
            {skills.map((skillCategory) => (
              <TabsTrigger key={skillCategory.category} value={skillCategory.category}>
                {skillCategory.category}
              </TabsTrigger>
            ))}
          </TabsList>
          {skills.map((skillCategory) => (
            <TabsContent key={skillCategory.category} value={skillCategory.category}>
              <Card>
                <CardHeader>
                  <CardTitle>{skillCategory.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[400px] w-full">
                    <ResponsiveContainer>
                      <BarChart data={skillCategory.items} layout="vertical" margin={{ left: 20 }}>
                        <XAxis type="number" hide />
                        <YAxis
                          dataKey="name"
                          type="category"
                          tickLine={false}
                          axisLine={false}
                          width={120}
                          tick={{ fill: 'hsl(var(--foreground))' }}
                        />
                        <Tooltip
                          cursor={{ fill: 'hsl(var(--secondary))' }}
                          content={<ChartTooltipContent />}
                        />
                        <Bar dataKey="proficiency" fill="var(--color-proficiency)" radius={4} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
