import { AuditResults } from "@/types/audit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Download, Share2, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { ScoreGauge } from "./ScoreGauge";
import { IssuesPanel } from "./IssuesPanel";
import { AIChat } from "./AIChat";

interface ComprehensiveAuditReportProps {
  results: AuditResults;
  onNewAudit: () => void;
}

export const ComprehensiveAuditReport = ({ results, onNewAudit }: ComprehensiveAuditReportProps) => {
  const formatUrl = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return 'text-success bg-success/10 border-success/20';
      case 'Needs Improvement': return 'text-warning bg-warning/10 border-warning/20';
      case 'Critical': return 'text-destructive bg-destructive/10 border-destructive/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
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
                Export PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Overall Score Dashboard */}
            <Card className="p-8 bg-gradient-secondary border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="text-center">
                  <h2 className="text-3xl font-bold mb-4">Overall SEO Health</h2>
                  <ScoreGauge score={results.overallHealth.overallScore} size="large" />
                </div>
                <div className="space-y-4">
                  <div className={`p-4 rounded-lg border ${getStatusColor(results.overallHealth.status)}`}>
                    <p className="font-medium">Status: {results.overallHealth.status}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-destructive">{results.overallHealth.critical}</div>
                      <div className="text-sm text-muted-foreground">Critical</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-warning">{results.overallHealth.major}</div>
                      <div className="text-sm text-muted-foreground">Major</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-info">{results.overallHealth.minor}</div>
                      <div className="text-sm text-muted-foreground">Minor</div>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">
                      {results.overallHealth.totalIssues} total issues found
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Detailed Analysis Tabs */}
            <Card className="p-6">
              <Tabs defaultValue="crawlability" className="space-y-6">
                <TabsList className="grid grid-cols-4 lg:grid-cols-8 gap-1">
                  <TabsTrigger value="crawlability" className="text-xs">Crawling</TabsTrigger>
                  <TabsTrigger value="onpage" className="text-xs">On-Page</TabsTrigger>
                  <TabsTrigger value="technical" className="text-xs">Technical</TabsTrigger>
                  <TabsTrigger value="structured" className="text-xs">Schema</TabsTrigger>
                  <TabsTrigger value="links" className="text-xs">Links</TabsTrigger>
                  <TabsTrigger value="media" className="text-xs">Media</TabsTrigger>
                  <TabsTrigger value="security" className="text-xs">Security</TabsTrigger>
                  <TabsTrigger value="ai" className="text-xs">AI Ready</TabsTrigger>
                </TabsList>

                <TabsContent value="crawlability" className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">Crawlability & Indexability</h3>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-bold ${getScoreColor(results.crawlability.score)}`}>
                        {results.crawlability.score}
                      </span>
                      <span className="text-muted-foreground">/100</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Robots & Sitemap</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span>Robots.txt</span>
                          <Badge variant={results.crawlability.robotsTxt.exists ? "default" : "destructive"}>
                            {results.crawlability.robotsTxt.exists ? "Found" : "Missing"}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Sitemap</span>
                          <Badge variant={results.crawlability.sitemap.exists ? "default" : "destructive"}>
                            {results.crawlability.sitemap.urls} URLs
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">HTTP Status Codes</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>200 (Success)</span>
                            <span className="text-success">{results.crawlability.httpStatus.status200}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>404 (Not Found)</span>
                            <span className="text-destructive">{results.crawlability.httpStatus.status404}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>301 (Redirects)</span>
                            <span className="text-warning">{results.crawlability.httpStatus.status301}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="onpage" className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">On-Page SEO</h3>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-bold ${getScoreColor(results.onPageSEO.score)}`}>
                        {results.onPageSEO.score}
                      </span>
                      <span className="text-muted-foreground">/100</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Title Tags</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Missing</span>
                          <span className="text-destructive">{results.onPageSEO.metadata.titles.missing}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Too Long</span>
                          <span className="text-warning">{results.onPageSEO.metadata.titles.tooLong}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Duplicates</span>
                          <span className="text-warning">{results.onPageSEO.metadata.titles.duplicates}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Headings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Missing H1</span>
                          <span className="text-destructive">{results.onPageSEO.headings.h1.missing}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Multiple H1</span>
                          <span className="text-warning">{results.onPageSEO.headings.h1.multiple}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Hierarchy Issues</span>
                          <span className="text-warning">{results.onPageSEO.headings.hierarchy.issues}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Content Quality</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Readability</span>
                          <Badge variant="outline">{results.onPageSEO.content.readability.level}</Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Thin Content</span>
                          <span className="text-warning">{results.onPageSEO.content.wordCount.thin}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Spelling Errors</span>
                          <span className="text-warning">{results.onPageSEO.content.spelling.errors}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="technical" className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">Technical SEO</h3>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-bold ${getScoreColor(results.technicalSEO.score)}`}>
                        {results.technicalSEO.score}
                      </span>
                      <span className="text-muted-foreground">/100</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Core Web Vitals</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">LCP (Largest Contentful Paint)</span>
                            <span className="text-sm font-mono">{results.technicalSEO.performance.coreWebVitals.lcp}s</span>
                          </div>
                          <Progress value={(4 - results.technicalSEO.performance.coreWebVitals.lcp) * 25} />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">CLS (Cumulative Layout Shift)</span>
                            <span className="text-sm font-mono">{results.technicalSEO.performance.coreWebVitals.cls}</span>
                          </div>
                          <Progress value={(0.25 - results.technicalSEO.performance.coreWebVitals.cls) * 400} />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Mobile & Performance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span>Mobile Responsive</span>
                          <Badge variant={results.technicalSEO.mobile.responsive ? "success" : "destructive"}>
                            {results.technicalSEO.mobile.responsive ? "Yes" : "No"}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Lazy Loading</span>
                          <Badge variant={results.technicalSEO.optimization.lazyLoading ? "success" : "destructive"}>
                            {results.technicalSEO.optimization.lazyLoading ? "Enabled" : "Disabled"}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Compression</span>
                          <Badge variant={results.technicalSEO.optimization.compression ? "success" : "destructive"}>
                            {results.technicalSEO.optimization.compression ? "Enabled" : "Disabled"}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="structured" className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">Structured Data</h3>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-bold ${getScoreColor(results.structuredData.score)}`}>
                        {results.structuredData.score}
                      </span>
                      <span className="text-muted-foreground">/100</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Schema Types Found</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {Object.entries(results.structuredData.schemas).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="capitalize">{key}</span>
                            <Badge variant={value ? "success" : "outline"}>
                              {value ? "Found" : "Missing"}
                            </Badge>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Rich Results</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="text-center space-y-2">
                          <div className="text-2xl font-bold text-success">
                            {results.structuredData.richResults.eligible}/{results.structuredData.richResults.total}
                          </div>
                          <div className="text-sm text-muted-foreground">Eligible for rich results</div>
                          <Progress value={(results.structuredData.richResults.eligible / results.structuredData.richResults.total) * 100} />
                        </div>
                        <div className="pt-2 border-t">
                          <div className="flex justify-between text-sm">
                            <span>Errors</span>
                            <span className="text-destructive">{results.structuredData.errors}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Warnings</span>
                            <span className="text-warning">{results.structuredData.warnings}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="ai" className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">AI Search Readiness</h3>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-bold ${getScoreColor(results.aiReadiness.score)}`}>
                        {results.aiReadiness.score}
                      </span>
                      <span className="text-muted-foreground">/100</span>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Card className="p-4">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Content Signals</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex justify-between">
                            <span>Clear Intro</span>
                            <Badge variant={results.aiReadiness.contentSignals.clearIntro ? "success" : "destructive"}>
                              {results.aiReadiness.contentSignals.clearIntro ? "Yes" : "No"}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>FAQs</span>
                            <span className="text-sm font-mono">{results.aiReadiness.contentSignals.faqs}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Author Info</span>
                            <Badge variant={results.aiReadiness.contentSignals.authorInfo ? "success" : "destructive"}>
                              {results.aiReadiness.contentSignals.authorInfo ? "Present" : "Missing"}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="p-4">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Schema Signals</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex justify-between">
                            <span>FAQ Schema</span>
                            <Badge variant={results.aiReadiness.structuredDataSignals.faqSchema ? "success" : "destructive"}>
                              {results.aiReadiness.structuredDataSignals.faqSchema ? "Found" : "Missing"}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>HowTo Schema</span>
                            <Badge variant={results.aiReadiness.structuredDataSignals.howtoSchema ? "success" : "destructive"}>
                              {results.aiReadiness.structuredDataSignals.howtoSchema ? "Found" : "Missing"}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Article Schema</span>
                            <Badge variant={results.aiReadiness.structuredDataSignals.articleSchema ? "success" : "destructive"}>
                              {results.aiReadiness.structuredDataSignals.articleSchema ? "Found" : "Missing"}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="p-4">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Quality Signals</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Entity Clarity</span>
                              <span className="text-sm font-mono">{results.aiReadiness.qualitySignals.entityClarity}%</span>
                            </div>
                            <Progress value={results.aiReadiness.qualitySignals.entityClarity} />
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Citations</span>
                            <span className="font-mono">{results.aiReadiness.qualitySignals.citations}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Contradictions</span>
                            <span className="text-destructive font-mono">{results.aiReadiness.qualitySignals.contradictions}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Card className="p-4">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">AI Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-3">{results.aiReadiness.explanation}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {results.aiReadiness.recommendations.map((rec, index) => (
                            <div key={index} className="flex items-start gap-2 p-3 bg-muted/30 rounded-lg">
                              <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{rec}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Additional tabs for other categories */}
                <TabsContent value="links">
                  <div className="text-center py-8">
                    <h3 className="text-lg font-semibold">Links Analysis</h3>
                    <p className="text-muted-foreground">Detailed link analysis coming soon...</p>
                  </div>
                </TabsContent>

                <TabsContent value="media">
                  <div className="text-center py-8">
                    <h3 className="text-lg font-semibold">Media Optimization</h3>
                    <p className="text-muted-foreground">Image and video analysis coming soon...</p>
                  </div>
                </TabsContent>

                <TabsContent value="security">
                  <div className="text-center py-8">
                    <h3 className="text-lg font-semibold">Security Analysis</h3>
                    <p className="text-muted-foreground">Security headers and SSL analysis coming soon...</p>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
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