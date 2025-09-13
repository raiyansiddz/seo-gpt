interface ScoreGaugeProps {
  score: number;
  size?: "small" | "medium" | "large";
  showLabel?: boolean;
}

export const ScoreGauge = ({ score, size = "medium", showLabel = true }: ScoreGaugeProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 70) return "text-warning";
    return "text-destructive";
  };

  const getScoreBackground = (score: number) => {
    if (score >= 90) return "stroke-success";
    if (score >= 70) return "stroke-warning";
    return "stroke-destructive";
  };

  const getSizeConfig = () => {
    switch (size) {
      case "small":
        return { diameter: 80, strokeWidth: 6, textSize: "text-xl", labelSize: "text-xs" };
      case "large":
        return { diameter: 200, strokeWidth: 12, textSize: "text-5xl", labelSize: "text-lg" };
      default:
        return { diameter: 120, strokeWidth: 8, textSize: "text-3xl", labelSize: "text-sm" };
    }
  };

  const config = getSizeConfig();
  const radius = (config.diameter - config.strokeWidth) / 2;
  const circumference = radius * Math.PI * 2;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: config.diameter, height: config.diameter }}>
        <svg
          width={config.diameter}
          height={config.diameter}
          className="transform -rotate-90"
          viewBox={`0 0 ${config.diameter} ${config.diameter}`}
        >
          {/* Background circle */}
          <circle
            cx={config.diameter / 2}
            cy={config.diameter / 2}
            r={radius}
            stroke="hsl(var(--muted))"
            strokeWidth={config.strokeWidth}
            fill="transparent"
            className="opacity-20"
          />
          {/* Progress circle */}
          <circle
            cx={config.diameter / 2}
            cy={config.diameter / 2}
            r={radius}
            strokeWidth={config.strokeWidth}
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`${getScoreBackground(score)} transition-all duration-1000 ease-out`}
            style={{
              animation: "gauge-fill 2s ease-out forwards"
            }}
          />
        </svg>
        
        {/* Score text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className={`font-bold ${config.textSize} ${getScoreColor(score)}`}>
              {score}
            </div>
            {showLabel && (
              <div className={`${config.labelSize} text-muted-foreground font-medium`}>
                Score
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};