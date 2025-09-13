import { AuditResults } from "@/types/audit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Globe,
  Smartphone,
  Shield,
  Zap,
  Search,
  BarChart3,
  Eye,
  Brain,
  ExternalLink,
  FileText,
  Monitor
} from "lucide-react";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ScoreGauge } from "./ScoreGauge";
import { IssuesPanel } from "./IssuesPanel";
import { AIChat } from "./AIChat";

interface ModernAuditReportProps {
  results: AuditResults;
  onNewAudit: () => void;
}

export const ModernAuditReport = ({ results, onNewAudit }: ModernAuditReportProps) => {
  const formatUrl = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  };

  const handleExportPDF = async () => {
    try {
      const element = document.getElementById('audit-report');
      if (!element) return;

      const canvas = await html2canvas(element, {
        height: element.scrollHeight,
        width: element.scrollWidth,
        scale: 0.8
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`SEO-Audit-${formatUrl(results.url)}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "success";
    if (score >= 70) return "warning";
    return "destructive";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 90) return "from-green-500 to-emerald-600";
    if (score >= 70) return "from-yellow-500 to-orange-500";
    return "from-red-500 to-rose-600";
  };

  const categoryData = [
    {
      id: "crawlability",
      label: "Crawlability",
      icon: Search,
      score: results.crawlability?.score || 0,
      description: "Search engine access and indexing"
    },
    {
      id: "onpage",
      label: "On-Page SEO",
      icon: Globe,
      score: results.onPageSEO?.score || 0,
      description: "Content optimization and meta tags"
    },
    {
      id: "technical",
      label: "Technical",
      icon: Zap,
      score: results.technicalSEO?.score || 0,
      description: "Performance and Core Web Vitals"
    },
    {
      id: "mobile",
      label: "Mobile",
      icon: Smartphone,
      score: results.mobileUsability?.score || 0,
      description: "Mobile-first user experience"
    },
    {
      id: "security",
      label: "Security",
      icon: Shield,
      score: results.security?.score || 0,
      description: "HTTPS and security headers"
    },
    {
      id: "ai",
      label: "AI Ready",
      icon: Brain,
      score: results.aiReadiness?.score || 0,
      description: "AI search optimization"
    }
  ];

  return (
    <div id="audit-report" className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Modern Header */}
      <div className="border-b bg-card/80 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button
                variant="ghost"
                onClick={onNewAudit}
                className="hover:bg-secondary/80 transition-all duration-200 hover:scale-105"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                New Audit
              </Button>
              <Separator orientation="vertical" className="h-8" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-xl text-foreground">{formatUrl(results.url)}</h1>
                  <p className="text-sm text-muted-foreground">
                    Analyzed {new Date(results.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="hover:bg-secondary/80 transition-colors">
                <Share2 className="w-4 h-4 mr-2" />
                Share Report
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="hover:bg-secondary/80 transition-colors"
                onClick={handleExportPDF}
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => window.open(results.url, '_blank')}
                className="hover:bg-secondary/80 transition-colors"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Visit Site
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          
          {/* Main Content */}
          <div className="xl:col-span-3 space-y-8">
            
            {/* Hero Score Section */}
            <Card className="p-8 bg-gradient-to-br from-card to-card/50 border-0 shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="text-center lg:text-left">
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold mb-2">SEO Health Score</h2>
                    <p className="text-muted-foreground text-lg">
                      Overall performance across all metrics
                    </p>
                  </div>
                  <div className="flex justify-center lg:justify-start">
                    <ScoreGauge score={results.overallHealth?.overallScore || 0} size="large" />
                  </div>
                </div>
                
                <div className="space-y-6">
                  {/* Status Badge */}
                  <div className="flex justify-center lg:justify-start">
                    <Badge 
                      variant={getScoreColor(results.overallHealth?.overallScore || 0)}
                      className="px-4 py-2 text-base font-semibold"
                    >
                      {results.overallHealth?.status || 'Unknown'}
                    </Badge>
                  </div>
                  
                  {/* Issue Summary */}
                  <div className="grid grid-cols-3 gap-4">
                    <Card className="p-4 bg-destructive/5 border-destructive/20">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-destructive">
                          {results.overallHealth?.critical || 0}
                        </div>
                        <div className="text-sm text-muted-foreground">Critical</div>
                      </div>
                    </Card>
                    <Card className="p-4 bg-warning/5 border-warning/20">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-warning">
                          {results.overallHealth?.major || 0}
                        </div>
                        <div className="text-sm text-muted-foreground">Major</div>
                      </div>
                    </Card>
                    <Card className="p-4 bg-info/5 border-info/20">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-info">
                          {results.overallHealth?.minor || 0}
                        </div>
                        <div className="text-sm text-muted-foreground">Minor</div>
                      </div>
                    </Card>
                  </div>
                  
                  <div className="text-center lg:text-left">
                    <p className="text-muted-foreground">
                      <span className="font-semibold">{results.overallHealth?.totalIssues || 0}</span> total issues found
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Category Overview Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryData.map((category) => (
                <Card key={category.id} className="p-4 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-gradient-to-br from-card to-card/80">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${getScoreGradient(category.score)} flex items-center justify-center`}>
                      <category.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">{category.label}</h3>
                      <p className="text-xs text-muted-foreground truncate">{category.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className={`text-2xl font-bold text-${getScoreColor(category.score)}`}>
                      {category.score}
                    </div>
                    <Progress value={category.score} className="w-16" />
                  </div>
                </Card>
              ))}
            </div>

            {/* Detailed Analysis Tabs */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="grid grid-cols-4 lg:grid-cols-6 gap-1 bg-secondary/50">
                  <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
                  <TabsTrigger value="technical" className="text-xs">Technical</TabsTrigger>
                  <TabsTrigger value="content" className="text-xs">Content</TabsTrigger>
                  <TabsTrigger value="mobile" className="text-xs">Mobile</TabsTrigger>
                  <TabsTrigger value="security" className="text-xs">Security</TabsTrigger>
                  <TabsTrigger value="ai" className="text-xs">AI Ready</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Key Performance Indicators
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="p-4">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            Visibility Metrics
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Page Title</span>
                            <Badge variant={results.onPageSEO?.metadata.titles.missing === 0 ? "success" : "destructive"}>
                              {results.onPageSEO?.metadata.titles.missing === 0 ? "Present" : "Missing"}
                            </Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Meta Description</span>
                            <Badge variant={results.onPageSEO?.metadata.descriptions.missing === 0 ? "success" : "destructive"}>
                              {results.onPageSEO?.metadata.descriptions.missing === 0 ? "Present" : "Missing"}
                            </Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Structured Data</span>
                            <Badge variant={results.structuredData?.schemas.webpage ? "success" : "destructive"}>
                              {results.structuredData?.schemas.webpage ? "Found" : "Missing"}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="p-4">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base flex items-center gap-2">
                            <Zap className="w-4 h-4" />
                            Performance Metrics
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Core Web Vitals LCP</span>
                              <span className="font-mono">{results.technicalSEO?.performance.coreWebVitals.lcp}s</span>
                            </div>
                            <Progress value={Math.max(0, 100 - (results.technicalSEO?.performance.coreWebVitals.lcp || 0) * 25)} />
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">Mobile Responsive</span>
                            <Badge variant={results.technicalSEO?.mobile.responsive ? "success" : "destructive"}>
                              {results.technicalSEO?.mobile.responsive ? "Yes" : "No"}
                            </Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm">HTTPS</span>
                            <Badge variant={results.security?.https.enforced ? "success" : "destructive"}>
                              {results.security?.https.enforced ? "Secure" : "Insecure"}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="technical" className="space-y-4">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Technical Performance
                  </h3>
                  
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Technical SEO score: <strong>{results.technicalSEO?.score || 0}/100</strong>. 
                      Focus on Core Web Vitals and mobile optimization for better rankings.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Core Web Vitals</CardTitle>
                        <CardDescription>Critical performance metrics</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">LCP (Largest Contentful Paint)</span>
                            <span className="text-sm font-mono">{results.technicalSEO?.performance.coreWebVitals.lcp}s</span>
                          </div>
                          <Progress value={Math.max(0, 100 - (results.technicalSEO?.performance.coreWebVitals.lcp || 0) * 25)} />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">CLS (Cumulative Layout Shift)</span>
                            <span className="text-sm font-mono">{results.technicalSEO?.performance.coreWebVitals.cls}</span>
                          </div>
                          <Progress value={Math.max(0, 100 - (results.technicalSEO?.performance.coreWebVitals.cls || 0) * 400)} />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Optimization</CardTitle>
                        <CardDescription>Performance optimizations</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Image Optimization</span>
                          <span className="text-sm">{results.technicalSEO?.optimization.imageOptimization || 0}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Lazy Loading</span>
                          <Badge variant={results.technicalSEO?.optimization.lazyLoading ? "success" : "destructive"}>
                            {results.technicalSEO?.optimization.lazyLoading ? "Enabled" : "Disabled"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Compression</span>
                          <Badge variant={results.technicalSEO?.optimization.compression ? "success" : "destructive"}>
                            {results.technicalSEO?.optimization.compression ? "Enabled" : "Disabled"}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="content" className="space-y-4">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Content Analysis
                  </h3>
                  
                  <Alert>
                    <FileText className="h-4 w-4" />
                    <AlertDescription>
                      Content quality score: <strong>{results.onPageSEO?.content?.wordCount?.adequate ? 85 : 45}/100</strong>. 
                      {results.onPageSEO?.content?.wordCount?.thin ? 'Content appears thin - consider expanding with more valuable information.' : 'Content length is adequate for SEO.'}
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Content Metrics</CardTitle>
                        <CardDescription>Word count and readability analysis</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Word Count</span>
                          <span className="text-sm font-mono">{results.onPageSEO?.content?.wordCount?.average || 0} words</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Content Quality</span>
                          <Badge variant={results.onPageSEO?.content?.wordCount?.adequate ? "success" : "destructive"}>
                            {results.onPageSEO?.content?.wordCount?.adequate ? "Adequate" : "Thin"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Readability Level</span>
                          <span className="text-sm">{results.onPageSEO?.content?.readability?.level || "Unknown"}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Content Issues</CardTitle>
                        <CardDescription>Identified content problems</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Duplicate Content</span>
                          <Badge variant={results.onPageSEO?.content?.duplicateContent?.internal === 0 ? "success" : "destructive"}>
                            {results.onPageSEO?.content?.duplicateContent?.internal === 0 ? "None Found" : "Issues Detected"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Keyword Stuffing</span>
                          <Badge variant={results.onPageSEO?.content?.keywords?.stuffing === 0 ? "success" : "destructive"}>
                            {results.onPageSEO?.content?.keywords?.stuffing === 0 ? "Not Detected" : "Issues Found"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Spelling Errors</span>
                          <span className="text-sm">{results.onPageSEO?.content?.spelling?.errors || 0} found</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="mobile" className="space-y-4">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Smartphone className="w-5 h-5" />
                    Mobile Experience
                  </h3>
                  
                  <Alert>
                    <Smartphone className="h-4 w-4" />
                    <AlertDescription>
                      Mobile usability score: <strong>{results.mobileUsability?.score || 0}/100</strong>. 
                      {results.mobileUsability?.viewport ? 'Your site is mobile-friendly with proper viewport configuration.' : 'Missing viewport meta tag - your site may not display properly on mobile devices.'}
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Mobile Configuration</CardTitle>
                        <CardDescription>Mobile optimization settings</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Viewport Meta Tag</span>
                          <Badge variant={results.mobileUsability?.viewport ? "success" : "destructive"}>
                            {results.mobileUsability?.viewport ? "Present" : "Missing"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Lighthouse Score</span>
                          <span className="text-sm font-mono">{results.mobileUsability?.lighthouseScore || 0}/100</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Mobile Performance</span>
                            <span className="font-mono">{results.mobileUsability?.lighthouseScore || 0}%</span>
                          </div>
                          <Progress value={results.mobileUsability?.lighthouseScore || 0} />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Mobile Issues</CardTitle>
                        <CardDescription>Touch and usability problems</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Tap Targets Too Small</span>
                          <span className="text-sm">{results.mobileUsability?.tapTargets?.tooSmall || 0} found</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Font Sizes Too Small</span>
                          <span className="text-sm">{results.mobileUsability?.fontSizes?.tooSmall || 0} found</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Layout Shifts</span>
                          <Badge variant={results.mobileUsability?.layoutShifts === 0 ? "success" : "destructive"}>
                            {results.mobileUsability?.layoutShifts === 0 ? "None" : `${results.mobileUsability?.layoutShifts} issues`}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="security" className="space-y-4">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Security Analysis
                  </h3>
                  
                  <Alert>
                    <Shield className="h-4 w-4" />
                    <AlertDescription>
                      Security score: <strong>{results.security?.score || 0}/100</strong>. 
                      {results.security?.https?.enforced ? 'Your site uses HTTPS encryption.' : 'Warning: Your site is not using HTTPS encryption, which can impact SEO rankings and user trust.'}
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">HTTPS & SSL</CardTitle>
                        <CardDescription>Encryption and certificate status</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">HTTPS Enforced</span>
                          <Badge variant={results.security?.https?.enforced ? "success" : "destructive"}>
                            {results.security?.https?.enforced ? "Yes" : "No"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">SSL Certificate</span>
                          <Badge variant={results.security?.ssl?.valid ? "success" : "destructive"}>
                            {results.security?.ssl?.valid ? "Valid" : "Invalid"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Mixed Content Issues</span>
                          <span className="text-sm">{results.security?.https?.mixedContent || 0} found</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Security Headers</CardTitle>
                        <CardDescription>HTTP security header implementation</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">HSTS Header</span>
                          <Badge variant={results.security?.headers?.hsts ? "success" : "destructive"}>
                            {results.security?.headers?.hsts ? "Present" : "Missing"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">X-Frame-Options</span>
                          <Badge variant={results.security?.headers?.xframe ? "success" : "destructive"}>
                            {results.security?.headers?.xframe ? "Present" : "Missing"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Content Security Policy</span>
                          <Badge variant={results.security?.headers?.csp ? "success" : "destructive"}>
                            {results.security?.headers?.csp ? "Present" : "Missing"}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="ai" className="space-y-4">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    AI Search Readiness
                  </h3>
                  
                  <Alert>
                    <Brain className="h-4 w-4" />
                    <AlertDescription>
                      AI Readiness score: <strong>{results.aiReadiness?.score || 0}/100</strong>. 
                      {results.aiReadiness?.explanation}
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Content Signals</CardTitle>
                        <CardDescription>AI-friendly content structure</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Clear Introduction</span>
                          <Badge variant={results.aiReadiness?.contentSignals.clearIntro ? "success" : "destructive"}>
                            {results.aiReadiness?.contentSignals.clearIntro ? "Yes" : "No"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Structured Information</span>
                          <span className="text-sm">{results.aiReadiness?.contentSignals.structuredInfo || 0} items</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Author Information</span>
                          <Badge variant={results.aiReadiness?.contentSignals.authorInfo ? "success" : "destructive"}>
                            {results.aiReadiness?.contentSignals.authorInfo ? "Present" : "Missing"}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Structured Data</CardTitle>
                        <CardDescription>Schema markup for AI understanding</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Article Schema</span>
                          <Badge variant={results.aiReadiness?.structuredDataSignals.articleSchema ? "success" : "destructive"}>
                            {results.aiReadiness?.structuredDataSignals.articleSchema ? "Found" : "Missing"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">FAQ Schema</span>
                          <Badge variant={results.aiReadiness?.structuredDataSignals.faqSchema ? "success" : "destructive"}>
                            {results.aiReadiness?.structuredDataSignals.faqSchema ? "Found" : "Missing"}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">How-to Schema</span>
                          <Badge variant={results.aiReadiness?.structuredDataSignals.howtoSchema ? "success" : "destructive"}>
                            {results.aiReadiness?.structuredDataSignals.howtoSchema ? "Found" : "Missing"}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* AI Recommendations */}
                  {results.aiReadiness?.recommendations && results.aiReadiness.recommendations.length > 0 && (
                    <Card className="p-4">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">AI Optimization Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {results.aiReadiness.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                {/* Add more tab content as needed */}
              </Tabs>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            <IssuesPanel 
              issues={results.topIssues || []}
              recommendations={results.topRecommendations || []}
            />
            
            <AIChat auditResults={results} />
          </div>
        </div>
      </div>
    </div>
  );
};