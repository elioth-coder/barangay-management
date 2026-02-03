import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/Components/ui/chart";
import { ResponsiveContainer } from "recharts";

interface Props {
    data: { month: string; certificates: number }[];
}

const chartConfig = {
    certificates: {
        label: "Certificates Requested: ",
        color: "var(--chart-1)",
    },
};

export default function CertificateRequestsBarChart({ data }: Props) {
    return (

        <ChartContainer config={chartConfig}>
            <div style={{ width: '100%', height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dashed" />}
                        />
                        <Bar dataKey="certificates" fill="var(--chart-1)" radius={4} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </ChartContainer>


    );
}
