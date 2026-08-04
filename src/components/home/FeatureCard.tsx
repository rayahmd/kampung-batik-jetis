import { Clock, Palette, Hand } from "@phosphor-icons/react/dist/ssr";
import { Card } from "@/components/ui/Card";

const iconMap = {
  Clock,
  Palette,
  Hand,
} as const;

interface FeatureCardProps {
  icon: keyof typeof iconMap;
  title: string;
  desc: string;
}

export const FeatureCard = ({ icon, title, desc }: FeatureCardProps) => {
  const Icon = iconMap[icon];
  return (
    <Card variant="hover-lift" className="p-6">
      <div className="size-12 rounded-lg bg-terracotta-50 text-terracotta-600 flex items-center justify-center mb-4">
        <Icon className="size-6" weight="duotone" />
      </div>
      <h3 className="font-display text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-stone-600 leading-relaxed">{desc}</p>
    </Card>
  );
};