import {
  Brain, Car, Compass, Crosshair, Dumbbell, Flag, Footprints, Gamepad2, LayoutGrid,
  ListChecks, Package, Share2, Shield, ShieldAlert, Sparkle, Swords, Target, Zap,
  type LucideIcon,
} from 'lucide-react';

/*
  One icon set only, resolved by name so content files can name an icon
  without importing from lucide themselves.
*/

const ICONS: Record<string, LucideIcon> = {
  Brain, Car, Compass, Crosshair, Dumbbell, Flag, Footprints, Gamepad2, LayoutGrid,
  ListChecks, Package, Share2, Shield, ShieldAlert, Sparkle, Swords, Target, Zap,
};

export function icon(name: string): LucideIcon {
  return ICONS[name] ?? ListChecks;
}
