import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { DistributionStatistic } from '../../utils/yearlyStatistics';


interface DistributionChartProps {
  data: DistributionStatistic[];
}

const COLORS = [
  '#681C32',
  '#893F50',
  '#C6A66B',
  '#B77C80',
  '#D5B9A5',
  '#8A746A',
  '#A5A58D',
  '#D9C7BE',
];

export function DistributionChart({ data }: DistributionChartProps) {
  if (data.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-dark-brown/60">
        No data available.
      </p>
    );
  }

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            innerRadius={65}
            outerRadius={95}
            paddingAngle={3}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend
            verticalAlign="bottom"
            wrapperStyle={{ fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
