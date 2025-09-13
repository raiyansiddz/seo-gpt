import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { AuditResults } from "@/types/audit";
import { AuditService } from "@/services/auditService";
import { Loader2, Search, Sparkles } from "lucide-react";

interface AuditFormProps {
  onAuditStart: () => void;
  onAuditComplete: (results: AuditResults) => void;
  isAnalyzing: boolean;
}

export const AuditForm = ({ onAuditStart, onAuditComplete, isAnalyzing }: AuditFormProps) => {
  const [url, setUrl] = useState("");
  const { toast } = useToast();

  const validateUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const normalizeUrl = (url: string): string => {
    url = url.trim();
    
    // Handle special cases like x.com, twitter.com
    if (url === 'x.com' || url === 'twitter.com') {
      return 'https://x.com';
    }
    
    // Add protocol if missing
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    
    return url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      toast({
        title: "URL Required",
        description: "Please enter a website URL to analyze",
        variant: "destructive",
      });
      return;
    }

    const formattedUrl = normalizeUrl(url);

    if (!validateUrl(formattedUrl)) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid website URL",
        variant: "destructive",
      });
      return;
    }

    onAuditStart();
    
    toast({
      title: "Analysis Started",
      description: "Analyzing your website across multiple AI platforms...",
    });

    try {
      const results = await AuditService.performAudit(formattedUrl);
      onAuditComplete(results);
      
      toast({
        title: "Analysis Complete",
        description: "Your website audit has been completed successfully!",
      });
    } catch (error) {
      console.error('Audit failed:', error);
      
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to analyze the website. Please check the URL and try again.",
        variant: "destructive",
      });
      
      // Reset the analyzing state by calling a fake empty result
      // This will cause Index.tsx to reset to the initial state
      onAuditComplete({} as AuditResults);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <div className="flex rounded-2xl bg-card/50 backdrop-blur-sm border border-border shadow-card p-2">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="url"
                placeholder="Enter your website URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-12 pr-4 py-4 text-lg bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/70"
                disabled={isAnalyzing}
              />
            </div>
            <Button
              type="submit"
              disabled={isAnalyzing || !url.trim()}
              className="bg-gradient-accent hover:bg-gradient-accent/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-primary disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Analyzing
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Analyze Now
                </>
              )}
            </Button>
          </div>
        </div>
        
        {isAnalyzing && (
          <div className="text-center space-y-6">
            {/* Video Container */}
            <div className="relative w-full max-w-md mx-auto">
              <video 
                autoPlay 
                loop 
                muted 
                className="w-full h-48 object-cover rounded-xl border shadow-lg"
              >
                <source src="/report-loading.webm" type="video/webm" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-black/10 rounded-xl flex items-center justify-center">
                <div className="text-white font-semibold text-lg">Analyzing Website...</div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="space-y-3">
              <div className="w-full bg-secondary rounded-full h-3">
                <div 
                  className="bg-gradient-primary h-3 rounded-full transition-all duration-1000 animate-pulse"
                  style={{ width: '75%' }}
                ></div>
              </div>
              <p className="text-muted-foreground animate-pulse">
                Running comprehensive analysis across AI search platforms...
              </p>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};