import { X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type ReaderSettings } from "./AzkarReader";

interface AzkarSettingsProps {
  settings: ReaderSettings;
  onSettingsChange: (settings: ReaderSettings) => void;
  onClose: () => void;
}

const backgroundOptions = [
  { value: "paper-cream", label: "Paper Cream", preview: "bg-paper-cream" },
  { value: "paper-vintage", label: "Vintage Paper", preview: "bg-paper-vintage" },
  { value: "paper-warm", label: "Warm Paper", preview: "bg-paper-warm" },
  { value: "peaceful", label: "Peaceful Blue", preview: "bg-peaceful" },
  { value: "dawn", label: "Dawn Pink", preview: "bg-dawn" },
  { value: "cream", label: "Soft Cream", preview: "bg-islamic-soft-cream" },
  { value: "white", label: "Clean White", preview: "bg-white" },
];

const textColorOptions = [
  { value: "paper", label: "Paper Text", preview: "text-paper-text" },
  { value: "default", label: "Default", preview: "text-foreground" },
  { value: "dark", label: "Dark", preview: "text-slate-800" },
  { value: "green", label: "Islamic Green", preview: "text-islamic-green" },
  { value: "gold", label: "Islamic Gold", preview: "text-islamic-gold" },
];

const arabicFonts = [
  { value: "Amiri", label: "Amiri (Traditional)" },
  { value: "Arial", label: "Arial" },
];

const otherFonts = [
  { value: "Inter", label: "Inter (Modern)" },
  { value: "system-ui", label: "System Default" },
  { value: "Georgia", label: "Georgia (Serif)" },
];

export const AzkarSettings: React.FC<AzkarSettingsProps> = ({
  settings,
  onSettingsChange,
  onClose,
}) => {
  const updateSetting = (key: keyof ReaderSettings, value: any) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Reader Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Settings */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)] p-4 space-y-6">
          
          {/* Background Color */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Background Theme
            </label>
            <div className="grid grid-cols-3 gap-2">
              {backgroundOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => updateSetting("backgroundColor", option.value)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    settings.backgroundColor === option.value
                      ? "border-islamic-green bg-islamic-green/10"
                      : "border-border hover:border-islamic-green/50"
                  }`}
                >
                  <div className={`w-full h-8 rounded ${option.preview} mb-2`}></div>
                  <p className="text-xs font-medium">{option.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Text Color */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Text Color
            </label>
            <div className="grid grid-cols-2 gap-2">
              {textColorOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => updateSetting("textColor", option.value)}
                  className={`p-3 rounded-lg border-2 transition-all text-center ${
                    settings.textColor === option.value
                      ? "border-islamic-green bg-islamic-green/10"
                      : "border-border hover:border-islamic-green/50"
                  }`}
                >
                  <div className={`text-sm font-medium mb-1 ${option.preview}`}>
                    Sample Text
                  </div>
                  <p className="text-xs text-muted-foreground">{option.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Font Sizes */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Arabic Font Size
              </label>
              <div className="flex gap-2">
                {[14, 16, 18, 20, 22, 24, 26, 28].map((size) => (
                  <button
                    key={size}
                    onClick={() => updateSetting("arabicFontSize", size)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      settings.arabicFontSize === size
                        ? "bg-islamic-green text-white"
                        : "bg-muted hover:bg-islamic-green/20 text-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Other Text Font Size
              </label>
              <div className="flex gap-2">
                {[12, 14, 16, 18, 20, 22, 24].map((size) => (
                  <button
                    key={size}
                    onClick={() => updateSetting("otherFontSize", size)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      settings.otherFontSize === size
                        ? "bg-islamic-green text-white"
                        : "bg-muted hover:bg-islamic-green/20 text-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Font Families */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Arabic Font Family
              </label>
              <Select
                value={settings.arabicFontFamily}
                onValueChange={(value) => updateSetting("arabicFontFamily", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {arabicFonts.map((font) => (
                    <SelectItem key={font.value} value={font.value}>
                      {font.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Other Text Font Family
              </label>
              <Select
                value={settings.otherFontFamily}
                onValueChange={(value) => updateSetting("otherFontFamily", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {otherFonts.map((font) => (
                    <SelectItem key={font.value} value={font.value}>
                      {font.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Preview */}
          <div className="p-4 border border-border rounded-lg">
            <h4 className="text-sm font-medium text-foreground mb-2">Preview:</h4>
            <div className="space-y-2">
              <p 
                className="font-arabic text-right"
                style={{ 
                  fontSize: `${settings.arabicFontSize}px`,
                  fontFamily: settings.arabicFontFamily
                }}
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p 
                className="italic"
                style={{ 
                  fontSize: `${settings.otherFontSize}px`,
                  fontFamily: settings.otherFontFamily
                }}
              >
                Bismillah ar-Rahman ar-Raheem
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};