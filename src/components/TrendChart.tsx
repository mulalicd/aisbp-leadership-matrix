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

const TrendChart = ({ data }: TrendChartProps) => {
  return (
    <Card variant="gradient" className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent-green/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-accent-green" />
          </div>
          <div>
            <CardTitle className="text-base font-display">Value Trajectory</CardTitle>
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
                  <stop offset="5%" stopColor="hsl(200, 100%, 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(200, 100%, 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="day" 
                stroke="hsl(215, 20%, 40%)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="hsl(215, 20%, 40%)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(222, 47%, 8%)',
                  border: '1px solid hsl(200, 100%, 50%)',
                  borderRadius: '8px',
                  boxShadow: '0 0 20px hsl(200, 100%, 50%, 0.3)',
                }}
                labelStyle={{ color: 'hsl(210, 40%, 96%)' }}
                itemStyle={{ color: 'hsl(200, 100%, 50%)' }}
                formatter={(value: number, name: string) => {
                  if (name === 'cash') return [`$${value.toLocaleString()}`, 'Cash'];
                  return [value, name];
                }}
                labelFormatter={(label) => `Day ${label}`}
              />
              <Area
                type="monotone"
                dataKey="cash"
                stroke="hsl(200, 100%, 50%)"
                strokeWidth={2}
                fill="url(#cashGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrendChart;
