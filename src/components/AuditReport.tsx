import { AuditResults } from "@/types/audit";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScoreGauge } from "@/components/ScoreGauge";
import { MetricCard } from "@/components/MetricCard";
import { IssuesPanel } from "@/components/IssuesPanel";
import { AIChat } from "@/components/AIChat";
import { ArrowLeft, Download, Share2 } from "lucide-react";

interface AuditReportProps {
  results: AuditResults;
  onNewAudit: () => void;
}

export const AuditReport = ({ results, onNewAudit }: AuditReportProps) => {
  const formatUrl = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={onNewAudit}
                className="hover:bg-secondary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                New Audit
              </Button>
              <div>
                <h1 className="font-semibold text-lg">{formatUrl(results.url)}</h1>
                <p className="text-sm text-muted-foreground">
                  Analyzed {new Date(results.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overall Score */}
            <Card className="p-8 text-center bg-gradient-secondary border-border">
              <h2 className="text-2xl font-bold mb-4">Overall SEO Score</h2>
              <ScoreGauge score={results.overallHealth.overallScore} size="large" />
              <p className="mt-4 text-muted-foreground">
                Your website scores {results.overallHealth.overallScore}/100 across all SEO factors
              </p>
            </Card>

            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MetricCard
                title="On-Page SEO"
                score={results.onPageSEO.score}
                color="primary"
                metrics={[
                  { label: "Missing Titles", value: results.onPageSEO.metadata.titles.missing.toString(), status: results.onPageSEO.metadata.titles.missing === 0 ? "good" : "error" },
                  { label: "Missing Descriptions", value: results.onPageSEO.metadata.descriptions.missing.toString(), status: results.onPageSEO.metadata.descriptions.missing === 0 ? "good" : "error" },
                  { label: "H1 Issues", value: (results.onPageSEO.headings.h1.missing + results.onPageSEO.headings.h1.multiple).toString(), status: results.onPageSEO.headings.h1.missing === 0 && results.onPageSEO.headings.h1.multiple === 0 ? "good" : "warning" },
                  { label: "Readability", value: results.onPageSEO.content.readability.level, status: results.onPageSEO.content.readability.score >= 70 ? "good" : "warning" }
                ]}
              />

              <MetricCard
                title="Technical SEO"
                score={results.technicalSEO.score}
                color="info"
                metrics={[
                  { label: "Core Web Vitals LCP", value: `${results.technicalSEO.performance.coreWebVitals.lcp}s`, status: results.technicalSEO.performance.coreWebVitals.lcp <= 2.5 ? "good" : results.technicalSEO.performance.coreWebVitals.lcp <= 4 ? "warning" : "error" },
                  { label: "Mobile Responsive", value: results.technicalSEO.mobile.responsive ? "Yes" : "No", status: results.technicalSEO.mobile.responsive ? "good" : "error" },
                  { label: "TTFB", value: `${results.technicalSEO.performance.ttfb}s`, status: results.technicalSEO.performance.ttfb <= 0.6 ? "good" : results.technicalSEO.performance.ttfb <= 1.2 ? "warning" : "error" },
                  { label: "Render Blocking", value: results.technicalSEO.javascript.renderBlocking.toString(), status: results.technicalSEO.javascript.renderBlocking === 0 ? "good" : "warning" }
                ]}
              />

              <MetricCard
                title="Crawlability"
                score={results.crawlability.score}
                color="success"
                metrics={[
                  { label: "Robots.txt", value: results.crawlability.robotsTxt.exists ? "Found" : "Missing", status: results.crawlability.robotsTxt.exists ? "good" : "error" },
                  { label: "Sitemap URLs", value: results.crawlability.sitemap.urls.toString(), status: results.crawlability.sitemap.exists ? "good" : "error" },
                  { label: "404 Errors", value: results.crawlability.httpStatus.status404.toString(), status: results.crawlability.httpStatus.status404 === 0 ? "good" : "warning" },
                  { label: "Orphan Pages", value: results.crawlability.orphanPages.toString(), status: results.crawlability.orphanPages === 0 ? "good" : "warning" }
                ]}
              />

              <MetricCard
                title="AI Search Readiness"
                score={results.aiReadiness.score}
                color="warning"
                metrics={[
                  { label: "FAQ Schema", value: results.aiReadiness.structuredDataSignals.faqSchema ? "Present" : "Missing", status: results.aiReadiness.structuredDataSignals.faqSchema ? "good" : "error" },
                  { label: "Entity Clarity", value: `${results.aiReadiness.qualitySignals.entityClarity}%`, status: results.aiReadiness.qualitySignals.entityClarity >= 80 ? "good" : results.aiReadiness.qualitySignals.entityClarity >= 60 ? "warning" : "error" },
                  { label: "Structured Info", value: results.aiReadiness.contentSignals.structuredInfo.toString(), status: results.aiReadiness.contentSignals.structuredInfo >= 10 ? "good" : "warning" },
                  { label: "Citations", value: results.aiReadiness.qualitySignals.citations.toString(), status: results.aiReadiness.qualitySignals.citations >= 5 ? "good" : "warning" }
                ]}
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <IssuesPanel 
              issues={results.topIssues}
              recommendations={results.topRecommendations}
            />
            
            <AIChat auditResults={results} />
          </div>
        </div>
      </div>
    </div>
  );
};