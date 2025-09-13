import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuditResults } from "@/types/audit";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  provider?: "openai" | "anthropic" | "perplexity" | "gemini";
}

interface AIChatProps {
  auditResults: AuditResults;
}

export const AIChat = ({ auditResults }: AIChatProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<"openai" | "anthropic" | "perplexity" | "gemini">("openai");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getProviderIcon = (provider: string) => {
    const icons = {
      openai: "🤖",
      anthropic: "🧠",
      perplexity: "🔍",
      gemini: "✨"
    };
    return icons[provider as keyof typeof icons] || "🤖";
  };

  const simulateAIResponse = async (userMessage: string, provider: string): Promise<string> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const responses = {
      openai: [
        "Based on your SEO audit, I recommend focusing on improving your meta descriptions to better target AI search queries. Your current title length is good, but the content could be more structured for AI understanding.",
        "Looking at your technical SEO, you're doing well with SSL and mobile responsiveness. However, adding more structured data could significantly improve your AI search visibility.",
        "Your performance metrics show room for improvement. Consider optimizing images and reducing JavaScript bundle size to improve Core Web Vitals."
      ],
      anthropic: [
        "I've analyzed your audit results and notice that while your SEO fundamentals are solid, there's significant opportunity to optimize for AI search engines like Claude, ChatGPT, and others.",
        "Your structured data implementation is basic. I'd suggest adding FAQ schema, How-to schema, and more detailed organization markup to improve AI understanding.",
        "The content structure could be enhanced for better AI comprehension. Consider using more semantic HTML elements and clear hierarchical headings."
      ],
      perplexity: [
        "Searching through current SEO best practices, I found that your site could benefit from implementing answer-box optimization techniques that work well with AI search engines.",
        "Based on recent AI search trends, your site needs better entity recognition markup. This will help search engines understand your content's context and relationships.",
        "Current research shows that sites with comprehensive FAQ sections and natural language content perform better in AI search results."
      ],
      gemini: [
        "Your audit reveals opportunities to enhance AI search compatibility. Focus on natural language optimization and question-answer content structures.",
        "I recommend implementing Google's latest structured data guidelines, which will improve how AI systems understand and present your content.",
        "Consider adding more conversational content that addresses user intent directly, as this performs well in AI-powered search environments."
      ]
    };

    const providerResponses = responses[provider as keyof typeof responses];
    return providerResponses[Math.floor(Math.random() * providerResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const aiResponse = await simulateAIResponse(userMessage.content, selectedProvider);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse,
        timestamp: new Date(),
        provider: selectedProvider
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "How can I improve my AI search ranking?",
    "What's wrong with my meta descriptions?",
    "How do I optimize for ChatGPT?",
    "Fix my Core Web Vitals"
  ];

  return (
    <Card className="p-6 h-96 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Bot className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">AI SEO Assistant</h3>
        <Sparkles className="w-4 h-4 text-primary ml-auto" />
      </div>

      {/* Provider Selector */}
      <div className="flex gap-1 mb-4 p-1 bg-muted rounded-lg">
        {["openai", "anthropic", "perplexity", "gemini"].map((provider) => (
          <button
            key={provider}
            onClick={() => setSelectedProvider(provider as any)}
            className={`flex-1 px-2 py-1 rounded text-xs font-medium transition-all ${
              selectedProvider === provider
                ? "bg-background shadow-sm text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {getProviderIcon(provider)} {provider.charAt(0).toUpperCase() + provider.slice(1)}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4">
        {messages.length === 0 ? (
          <div className="text-center py-8">
            <Bot className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-sm text-muted-foreground mb-4">
              Ask me anything about your SEO audit results
            </p>
            <div className="grid grid-cols-1 gap-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputValue(question)}
                  className="text-xs bg-secondary/50 hover:bg-secondary p-2 rounded text-left transition-all"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {message.role === "assistant" && message.provider && (
                    <div className="flex items-center gap-1 mb-1 text-xs opacity-70">
                      <span>{getProviderIcon(message.provider)}</span>
                      <span>{message.provider}</span>
                    </div>
                  )}
                  {message.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2 justify-start">
                <div className="bg-muted p-3 rounded-lg text-sm">
                  <div className="flex items-center gap-1 mb-1 text-xs opacity-70">
                    <span>{getProviderIcon(selectedProvider)}</span>
                    <span>{selectedProvider}</span>
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about your SEO results..."
          disabled={isLoading}
          className="flex-1"
        />
        <Button
          onClick={handleSendMessage}
          disabled={!inputValue.trim() || isLoading}
          size="sm"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
};