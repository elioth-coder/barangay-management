import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/Components/ui/chart"
import {useEffect, useState } from "react"
import { router } from "@inertiajs/react"

export const description = "A radial chart with stacked sections"



const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function RadialChart({ count, seekerYear }: { count: any, seekerYear: any }) {


  const max = 1000;
  const chartData = [
    { name: "Jobseekers", value: count },
    { name: "Remaining", value: Math.max(max - count, 0) },
  ];


  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];


  const [filters, setFilters] = useState({
    startMonth: "",
    endMonth: "",
    year: "",
  });


  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (!filters.startMonth || !filters.endMonth || !filters.year) return;

    router.reload({
      only: ['jobseeker'], // Reload just the jobseeker count
      data: {
        startMonth: filters.startMonth,
        endMonth: filters.endMonth,
        year: filters.year,
      },

    });
  }, [filters]);


  const monthCount = (() => {
    const startIndex = months.indexOf(filters.startMonth);
    const endIndex = months.indexOf(filters.endMonth);

    if (startIndex !== -1 && endIndex !== -1 && endIndex >= startIndex) {
      return endIndex - startIndex + 1;
    }

    return 0;
  })();



  return (
    <Card className="flex flex-col rounded">
      <CardHeader className="items-center pb-0">
        <CardTitle className="w-full flex items-center gap-x-2 justify-end">
          <select
            name="year"
            onChange={handleChange}
            className="border-none text-sm p-0 px-8 dark:bg-transparent dark:ring-slate-800 py-1 rounded-md"
          >
            <option value="" className="dark:bg-zinc-900">Year</option>
            {seekerYear.map((items: string, indexs: number) => (
              <option value={items} key={indexs} className="dark:bg-slate-950 ">{items}</option>
            ))}
          </select>
          {/* <button><Download className="size-4" /></button> */}
        </CardTitle>
        <CardTitle>Counts</CardTitle>
        <CardDescription>
          <select
            name="startMonth"
            onChange={handleChange}
            className="border-none text-sm p-0 px-8 dark:bg-transparent dark:ring-slate-800 py-1 rounded-md"
          >
            <option value=""  className="dark:bg-slate-950">Start Month</option>
            {months.map((item, index) => (
              <option value={item} key={index}  className="dark:bg-slate-950 ">{item}</option>
            ))}
          </select>

          <span>-</span>

          <select
            name="endMonth"
            onChange={handleChange}
            className="border-none text-sm p-0 px-8 focus-ring-none dark:bg-transparent dark:ring-slate-800 py-1 rounded-md"
          >
            <option value="" className="dark:bg-slate-950">End Month</option>
            {months.map((item, index) => (
              <option value={item} key={index} className="dark:bg-slate-950">{item}</option>
            ))}
          </select>




        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 items-center pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-[250px]"
        >
          <RadialBarChart
            data={chartData}
            endAngle={180}
            innerRadius={80}
            outerRadius={130}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 16}
                          className="fill-foreground text-2xl font-bold"
                        >
                          {count.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 4}
                          className="fill-muted-foreground"
                        >
                          Jobseekers
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </PolarRadiusAxis>
            <RadialBar
              dataKey="value"
              cornerRadius={5}
              fill="var(--chart-1)"
              className="stroke-transparent stroke-2"
            />


          </RadialBarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="text-muted-foreground leading-none">
          {monthCount > 0
            ? `Showing total First Time Job Seekers for the last ${monthCount} month${monthCount > 1 ? 's' : ''}`
            : 'Showing total First Time Job Seekers'}
        </div>

      </CardFooter>
    </Card>
  )
}
