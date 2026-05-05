"use client";

import { TrendingUp } from "lucide-react";
import { Line, LineChart, CartesianGrid, XAxis } from "recharts"; // تغییر: حذف Area, AreaChart و اضافه کردن Line, LineChart

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";

export const description = "A simple step line chart";

const chartData = [
    { month: "فروردین", desktop: 186 },
    { month: "اردیبهشت", desktop: 305 },
    { month: "خرداد", desktop: 237 },
    { month: "تیر", desktop: 73 },
    { month: "مرداد", desktop: 209 },
    { month: "شهریور", desktop: 214 },
    { month: "مهر", desktop: 186 },      
    { month: "آبان", desktop: 305 },     
    { month: "آذر", desktop: 237 },      
    { month: "دی", desktop: 73 },        
    { month: "بهمن", desktop: 209 },     
    { month: "اسفند", desktop: 214 },    
];

const chartConfig = {
    desktop: {
        label: "تومان",
        color: "var(--color-ok-color)",
    },
} satisfies ChartConfig;
export function ChartLine() {
    // نام کامپوننت را تغییر دادم (اختیاری)
    return (
        <Card className="">
            <CardHeader>
                <CardTitle>فروش</CardTitle> {/* عنوان تغییر کرد */}
                <CardDescription>نمودار فروش یکسال گذشته</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <LineChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <Line
                            dataKey="desktop"
                            //   type="step" // کلید اصلی: خط پله‌ای (خط شکسته)
                            stroke="var(--color-desktop)"
                            strokeWidth={2}
                            dot={false} // اگر می‌خواهید نقطه‌ها نمایش داده نشوند
                            // اگر نقطه می‌خواهید، dot={true} یا حذف کنید
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
            <CardFooter>
                <div className="flex w-full items-start gap-2 text-sm">
                    <div className="grid gap-2">
                        <div className="flex items-center gap-2 leading-none font-medium">
                            Trending up by 5.2% this month{" "}
                            <TrendingUp className="h-4 w-4" />
                        </div>
                        <div className="flex items-center gap-2 leading-none text-muted-foreground">
                            January - June 2024
                        </div>
                    </div>
                </div>
            </CardFooter>
        </Card>
    );
}
