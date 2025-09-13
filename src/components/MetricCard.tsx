import { Card } from "@/components/ui/card";
import { ScoreGauge } from "@/components/ScoreGauge";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface Metric {
  label: string;
  value: string;
  status: "good" | "warning" | "error";
}

interface MetricCardProps {
  title: string;
  score: number;
  color: "primary" | "info" | "success" | "warning";
  metrics: Metric[];
}

export const MetricCard = ({ title, score, color, metrics }: MetricCardProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case "error":
        return <XCircle className="w-4 h-4 text-destructive" />;
      default:
        return null;
    }
  };

  const getColorClass = () => {
    switch (color) {
      case "primary":
        return "border-primary/20 bg-primary/5";
      case "info":
        return "border-info/20 bg-info/5";
      case "success":
        return "border-success/20 bg-success/5";
      case "warning":
        return "border-warning/20 bg-warning/5";
      default:
        return "border-border";
    }
  };

  return (
    <Card className={`p-6 ${getColorClass()}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        <ScoreGauge score={score} size="small" showLabel={false} />
      </div>
      
      <div className="space-y-3">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getStatusIcon(metric.status)}
              <span className="text-sm text-muted-foreground">{metric.label}</span>
            </div>
            <span className="text-sm font-medium">{metric.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};