type Props = {
    completed: number;
    total: number;
    size?: number;
    stroke?: number;
};

function TaskProgressRing({ completed, total, size = 35, stroke = 5 }: Props) {
    const progress = total === 0 ? 0 : completed / total;

    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;

    const offset = circumference * (1 - progress);

    let color = "#ef4444"; // red

    if (progress >= 1) {
        color = "#22c55e";
    } else if (progress >= 0.7) {
        color = "#84cc16";
    } else if (progress >= 0.4) {
        color = "#f59e0b";
    }

    return (
        <div
            className="relative"
            style={{
                width: size,
                height: size,
            }}
        >
            <svg
                width={size}
                height={size}
                className="-rotate-90"
            >
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="currentColor"
                    strokeWidth={stroke}
                    className="text-muted/30"
                    fill="transparent"
                />

                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={color}
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{
                        transition: "stroke-dashoffset .35s ease",
                    }}
                />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[11px] font-semibold">
                    {completed}/{total}
                </span>
            </div>
        </div>
    );
}

export default TaskProgressRing;