import { PieChart, Pie, Cell } from "recharts";

type Props = {
    value: number;
    label: string;
};

const getColor = (value: number) => {
    if (value < 25) return "#3d7a57";
    if (value < 60) return "#c58c2b";
    return "#a94238";
};

export const RiskGauge = ({ value, label }: Props) => {
    const normalizedValue = Math.max(0, Math.min(100, value));
    const data = [
        { value: normalizedValue },
        { value: 100 - normalizedValue }
    ];

    return (
        <div className="gauge-card">
            <PieChart width={220} height={160}>
                <Pie
                    data={data}
                    startAngle={180}
                    endAngle={0}
                    innerRadius={54}
                    outerRadius={74}
                    dataKey="value"
                    stroke="none"
                >
                    <Cell fill={getColor(normalizedValue)} />
                    <Cell fill="#d9ddd6" />
                </Pie>
            </PieChart>
            <div className="gauge-value">{normalizedValue.toFixed(2)}%</div>
            <p className="gauge-label">{label}</p>
        </div>
    );
};
