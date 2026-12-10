import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const Chart = ({ data }) => {
  return (
    <div className="">
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="date" />

            <YAxis
              tickFormatter={(value) => `${value} kg`}
            />

            <Tooltip
              formatter={(value) => [
                `${Number(value).toLocaleString("id-ID")} kg`,
                "Tonase Terjual",
              ]}
              labelFormatter={(label) => `${label}`}
            />

            <Line
              type="monotone"
              dataKey="tonnage"
              stroke="#222C5F"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Chart;