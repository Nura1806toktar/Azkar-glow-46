import { useState } from "react";
import { Sunrise, Sunset } from "lucide-react";
import { AzkarReader } from "@/components/AzkarReader";

export type AzkarType = "morning" | "evening";

const Index = () => {
  const [selectedAzkar, setSelectedAzkar] = useState<AzkarType | null>(null);

  if (selectedAzkar) {
    return (
      <AzkarReader
        type={selectedAzkar}
        onBack={() => setSelectedAzkar(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold text-foreground font-arabic">
            أذكار المسلم
          </h1>
          <p className="text-muted-foreground text-sm">
            Daily Remembrance
          </p>
        </div>

        {/* Selection */}
        <div className="space-y-4">
          <button
            onClick={() => setSelectedAzkar("morning")}
            className="w-full p-6 bg-card hover:bg-accent rounded-2xl border border-border transition-colors text-left group"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-amber-50 rounded-xl group-hover:bg-amber-100 transition-colors">
                <Sunrise className="h-6 w-6 text-amber-600" />
              </div>
              <div className="flex-1 space-y-1">
                <h2 className="font-medium text-foreground group-hover:text-accent-foreground">
                  Morning Azkar
                </h2>
                <p className="text-sm text-muted-foreground font-arabic">
                  أذكار الصباح
                </p>
                <p className="text-xs text-muted-foreground">
                  Start your day with remembrance
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setSelectedAzkar("evening")}
            className="w-full p-6 bg-card hover:bg-accent rounded-2xl border border-border transition-colors text-left group"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors">
                <Sunset className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1 space-y-1">
                <h2 className="font-medium text-foreground group-hover:text-accent-foreground">
                  Evening Azkar
                </h2>
                <p className="text-sm text-muted-foreground font-arabic">
                  أذكار المساء
                </p>
                <p className="text-xs text-muted-foreground">
                  End your day seeking protection
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;