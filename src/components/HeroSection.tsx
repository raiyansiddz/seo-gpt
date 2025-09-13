export const HeroSection = () => {
  return <div className="relative text-center pt-20 pb-20 px-4 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-primary rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-gradient-accent rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-info/30 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Clean Hero Section without image */}
        <div className="mb-12 relative">
          <div className="relative inline-block">
            {/* Floating AI Badge */}
            <div className="w-20 h-20 bg-gradient-primary rounded-3xl flex items-center justify-center shadow-xl animate-float mx-auto">
              <span className="text-white text-3xl font-bold">AI</span>
            </div>
          </div>
        </div>

        {/* Enhanced Typography */}
        <div className="space-y-8">
          <h1 className="text-6xl md:text-7xl xl:text-8xl font-black leading-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent animate-float">
              AI SEO Audit
            </span>
            <br />
            <span className="text-4xl md:text-5xl xl:text-6xl font-semibold text-foreground/90">
              for Your Website
            </span>
          </h1>

          <p className="text-xl md:text-2xl xl:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
            Get <span className="font-semibold text-primary">real insights</span> and optimize your website for 
            <br className="hidden md:block" />
            <span className="bg-gradient-accent bg-clip-text text-transparent font-semibold">
              ChatGPT, Gemini, Claude, and Google AI Overviews
            </span>
          </p>

          {/* Enhanced Feature Pills */}
          <div className="flex flex-wrap justify-center gap-6 pt-8">
            {[{
            icon: "🤖",
            label: "AI Search Ready",
            color: "primary"
          }, {
            icon: "⚡",
            label: "Real-time Analysis",
            color: "info"
          }, {
            icon: "🔍",
            label: "Deep Technical SEO",
            color: "success"
          }, {
            icon: "🎯",
            label: "LLM Optimized",
            color: "warning"
          }].map((feature, index) => <div key={feature.label} className={`flex items-center gap-3 px-6 py-3 bg-card/50 backdrop-blur-sm border border-border rounded-full 
                           hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-default
                           animate-fade-in`} style={{
            animationDelay: `${index * 200}ms`
          }}>
                <div className={`w-8 h-8 rounded-full bg-${feature.color} flex items-center justify-center text-white text-sm`}>
                  {feature.icon}
                </div>
                <span className="font-medium text-foreground">{feature.label}</span>
              </div>)}
          </div>

          {/* Trust Indicators */}
          <div className="pt-8 flex flex-wrap justify-center items-center gap-8 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>100% Free Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-info rounded-full"></div>
              <span>No Registration Required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Instant Results</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
};