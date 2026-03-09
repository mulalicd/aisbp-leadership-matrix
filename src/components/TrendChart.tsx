import { forwardRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface TrendChartProps {
  data: Array<{
    day: number;
    cash: number;
    stability: number;
    reputation: number;
    risk: number;
  }>;
}

const TrendChart = forwardRef<HTMLDivElement, TrendChartProps>(({ data }, ref) => {
  return (
    <Card ref={ref} variant="default" className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-sm bg-accent-green/10 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-accent-green" />
          </div>
          <div>
            <CardTitle className="text-base">Value Trajectory</CardTitle>
            <p className="text-xs text-muted-foreground">Cash & stability over time</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="cashGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(0, 84%, 44%)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="hsl(0, 84%, 44%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="day" 
                stroke="hsl(0, 0%, 60%)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="hsl(0, 0%, 60%)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(0, 0%, 100%)',
                  border: '1px solid hsl(0, 0%, 88%)',
                  borderRadius: '4px',
                  boxShadow: '0 4px 12px hsl(0, 0%, 0%, 0.08)',
                }}
                labelStyle={{ color: 'hsl(0, 0%, 7%)', fontWeight: 600 }}
                itemStyle={{ color: 'hsl(0, 84%, 44%)' }}
                formatter={(value: number, name: string) => {
                  if (name === 'cash') return [`$${value.toLocaleString()}`, 'Cash'];
                  return [value, name];
                }}
                labelFormatter={(label) => `Day ${label}`}
              />
              <Area
                type="monotone"
                dataKey="cash"
                stroke="hsl(0, 84%, 44%)"
                strokeWidth={2}
                fill="url(#cashGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
});

TrendChart.displayName = 'TrendChart';

export default TrendChart;
