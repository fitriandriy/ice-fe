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
  const formatRupiah = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="">
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, left: 15, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
            />

            <YAxis
              tickFormatter={(value) =>
                `${(value / 1000000).toFixed(1)} jt`
              }
              tick={{ fontSize: 12 }}
            />

            <Tooltip
              formatter={(value) => [
                formatRupiah(value),
                "Penjualan",
              ]}
              labelFormatter={(label) => `${label}`}
            />

            <Line
              type="monotone"
              dataKey="sales"
              stroke="#222C5F"
              strokeWidth={3}
              dot={{ r: 4, fill: "#222C5F" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Chart;