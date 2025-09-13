import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Lightbulb } from "lucide-react";

interface IssuesPanelProps {
  issues: Array<{
    category: string;
    issue: string;
    severity: 'critical' | 'major' | 'minor';
    impact: string;
    fix: string;
  }>;
  recommendations: Array<{
    category: string;
    recommendation: string;
    priority: 'high' | 'medium' | 'low';
    impact: string;
    effort: string;
  }>;
}

export const IssuesPanel = ({ issues, recommendations }: IssuesPanelProps) => {
  return (
    <div className="space-y-4">
      {/* Top Issues */}
      <Card className="p-6 border-destructive/20 bg-destructive/5">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-destructive" />
          <h3 className="font-semibold">Critical Issues</h3>
          <Badge variant="destructive" className="ml-auto">
            {issues.length}
          </Badge>
        </div>
        <div className="space-y-2">
          {issues.map((issue, index) => (
            <div key={index} className="bg-card/50 p-4 rounded-lg border border-destructive/20 space-y-2">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs">
                      {issue.category}
                    </Badge>
                    <Badge 
                      variant={issue.severity === 'critical' ? 'destructive' : issue.severity === 'major' ? 'secondary' : 'outline'}
                      className="text-xs"
                    >
                      {issue.severity}
                    </Badge>
                  </div>
                  <p className="font-medium text-sm mb-1">{issue.issue}</p>
                  <p className="text-xs text-muted-foreground mb-2">{issue.impact}</p>
                  <p className="text-xs text-success font-medium">💡 {issue.fix}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Top Recommendations */}
      <Card className="p-6 border-success/20 bg-success/5">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-success" />
          <h3 className="font-semibold">Quick Wins</h3>
          <Badge variant="secondary" className="ml-auto bg-success/20 text-success">
            {recommendations.length}
          </Badge>
        </div>
        <div className="space-y-2">
          {recommendations.map((recommendation, index) => (
            <div key={index} className="bg-card/50 p-4 rounded-lg border border-success/20 space-y-2">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs">
                      {recommendation.category}
                    </Badge>
                    <Badge 
                      variant={recommendation.priority === 'high' ? 'destructive' : recommendation.priority === 'medium' ? 'secondary' : 'outline'}
                      className="text-xs"
                    >
                      {recommendation.priority} priority
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {recommendation.effort} effort
                    </Badge>
                  </div>
                  <p className="font-medium text-sm mb-1">{recommendation.recommendation}</p>
                  <p className="text-xs text-muted-foreground">{recommendation.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};