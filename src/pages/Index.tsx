import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { AuditForm } from "@/components/AuditForm";
import { ModernAuditReport } from "@/components/ModernAuditReport";
import { AuditResults } from "@/types/audit";

const Index = () => {
  const [auditResults, setAuditResults] = useState<AuditResults | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAuditComplete = (results: AuditResults) => {
    setAuditResults(results);
    setIsAnalyzing(false);
  };

  const handleAuditStart = () => {
    setIsAnalyzing(true);
    setAuditResults(null);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {!auditResults || Object.keys(auditResults).length === 0 ? (
        <div className="min-h-screen flex flex-col">
          <HeroSection />
          <div className="flex-1 flex items-center justify-center px-4 pb-20">
            <AuditForm 
              onAuditStart={handleAuditStart}
              onAuditComplete={handleAuditComplete}
              isAnalyzing={isAnalyzing}
            />
          </div>
        </div>
      ) : (
        <ModernAuditReport 
          results={auditResults} 
          onNewAudit={() => {
            setAuditResults(null);
            setIsAnalyzing(false);
          }}
        />
      )}
    </div>
  );
};

export default Index;