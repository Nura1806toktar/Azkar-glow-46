import { X } from "lucide-react";
import { type Dua } from "@/data/duas";

interface DuaMenuProps {
  duas: Array<{ key: string; dua: Dua }>;
  currentIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export const AzkarMenu: React.FC<DuaMenuProps> = ({
  duas,
  currentIndex,
  onSelect,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Dua List</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* List */}
        <div className="overflow-y-auto max-h-96">
          {duas.map(({ key, dua }, index) => (
            <button
              key={key}
              onClick={() => onSelect(index)}
              className={`w-full text-left p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors ${
                index === currentIndex ? "bg-islamic-green/10 border-l-4 border-l-islamic-green" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground mb-1">
                    {key}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {dua.translations?.kazakh?.substring(0, 100) || "—"}...
                  </p>
                </div>
                {index === currentIndex && (
                  <div className="ml-2 w-2 h-2 bg-islamic-green rounded-full"></div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};