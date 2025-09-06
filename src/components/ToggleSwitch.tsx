import { Switch } from "@/components/ui/switch";

interface ToggleSwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  label,
  checked,
  onChange,
}) => {
  return (
    <div className="flex items-center justify-between mb-3 p-3 bg-white/60 rounded-lg">
      <label className="text-sm font-medium text-foreground cursor-pointer">
        {label}
      </label>
      <Switch
        checked={checked}
        onCheckedChange={onChange}
        className="data-[state=checked]:bg-islamic-green"
      />
    </div>
  );
};