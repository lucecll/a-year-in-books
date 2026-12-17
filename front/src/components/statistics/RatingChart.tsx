import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DistributionStatistic } from '../../utils/yearlyStatistics';

interface RatingChartProps {
  data: DistributionStatistic[];
}

export function RatingChart({ data }: RatingChartProps) {
  const ratings = [1, 2, 3, 4, 5].map((rating) => ({
    name: `${rating} ★`,
    value:
      data.find((item) => Number(item.name) === rating)?.value ?? 0,
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={ratings}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E8DDD9"
          />

          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
          />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#C6A66B"
            radius={[5, 5, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
