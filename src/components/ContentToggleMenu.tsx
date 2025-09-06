import { X, List } from "lucide-react";
import { ToggleSwitch } from "./ToggleSwitch";
import { type ReaderSettings } from "./AzkarReader";

interface ContentToggleMenuProps {
  settings: ReaderSettings;
  onSettingsChange: (settings: ReaderSettings) => void;
  onClose: () => void;
}

export const ContentToggleMenu: React.FC<ContentToggleMenuProps> = ({
  settings,
  onSettingsChange,
  onClose,
}) => {
  const handleToggle = (key: keyof ReaderSettings, value: boolean) => {
    onSettingsChange({
      ...settings,
      [key]: value,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <List className="h-5 w-5" />
            Content Display
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          <div className="space-y-3">
            <ToggleSwitch
              label="Arabic Text"
              checked={settings.showArabic}
              onChange={(checked) => handleToggle('showArabic', checked)}
            />
            
            <ToggleSwitch
              label="Transliteration"
              checked={settings.showTransliteration}
              onChange={(checked) => handleToggle('showTransliteration', checked)}
            />
            
            <ToggleSwitch
              label="Translation"
              checked={settings.showTranslation}
              onChange={(checked) => handleToggle('showTranslation', checked)}
            />
            
            <ToggleSwitch
              label="Benefits"
              checked={settings.showBenefits}
              onChange={(checked) => handleToggle('showBenefits', checked)}
            />
          </div>

          <div className="pt-4 border-t border-border">
            <button
              onClick={onClose}
              className="w-full btn-islamic"
            >
              Apply Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};