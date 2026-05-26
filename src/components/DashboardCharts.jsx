import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function DashboardCharts({
  products,
}) {
  const data = products.map(
    (item) => ({
      name: item.name,
      price: item.price,
    })
  );

  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl mt-10">
      {/* HEADER */}
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold tracking-[5px] text-white">
          PRODUCT ANALYTICS
        </h2>

        <p className="text-gray-300 mt-3 tracking-widest">
          SmartShop AI
          Dashboard Insights
        </p>
      </div>

      {/* CHART */}
      <div className="h-[400px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart
            data={data}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.1)"
            />

            <XAxis
              dataKey="name"
              stroke="#ffffff"
            />

            <YAxis
              stroke="#ffffff"
            />

            <Tooltip
              contentStyle={{
                background:
                  "rgba(0,0,0,0.8)",

                border:
                  "1px solid rgba(255,255,255,0.2)",

                borderRadius:
                  "15px",

                color:
                  "#fff",
              }}
            />

            <Bar
              dataKey="price"
              radius={[
                10, 10, 0, 0,
              ]}
              fill="#22c55e"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DashboardCharts;