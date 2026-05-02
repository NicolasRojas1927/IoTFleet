import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend
} from "recharts";

export default function FuelChart({ data }) {
  return (
    <LineChart
      width={800}
      height={300}
      data={data}
      style={{
        background: "#1e1e1e",
        borderRadius: "10px",
        padding: "10px"
      }}
    >
      <CartesianGrid strokeDasharray="3 3" stroke="#444" />

      <XAxis dataKey="time" stroke="#ccc" />
      <YAxis stroke="#ccc" />

      <Tooltip
        contentStyle={{ backgroundColor: "#333", border: "none" }}
        labelStyle={{ color: "#fff" }}
      />

      <Legend />

      <Line
        type="monotone"
        dataKey="fuel"
        name="Combustible"
        stroke="#00ff88"
        strokeWidth={2}
        dot={false}
      />

      <Line
        type="monotone"
        dataKey="temperature"
        name="Temperatura"
        stroke="#ff4d4d"
        strokeWidth={2}
        dot={false}
      />
    </LineChart>
  );
}