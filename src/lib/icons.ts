import {
  Brain, Car, Compass, Crosshair, Dumbbell, FileText, Flag, Footprints, Gamepad2, Hand,
  KeyRound, LayoutGrid, Library, ListChecks, Monitor, Package, PartyPopper, Share2, Shield,
  ShieldAlert, SlidersHorizontal, Sparkle, Swords, Target, Users, Zap,
  type LucideIcon,
} from 'lucide-react';

/*
  One icon set only, resolved by name so content files can name an icon
  without importing from lucide themselves. Named imports, never a wildcard:
  a wildcard pulls the whole icon set into the bundle.
*/

const ICONS: Record<string, LucideIcon> = {
  Brain, Car, Compass, Crosshair, Dumbbell, FileText, Flag, Footprints, Gamepad2, Hand,
  KeyRound, LayoutGrid, Library, ListChecks, Monitor, Package, PartyPopper, Share2, Shield,
  ShieldAlert, SlidersHorizontal, Sparkle, Swords, Target, Users, Zap,
};

/** The names a content file may use. The tests check every one resolves. */
export const ICON_NAMES = new Set(Object.keys(ICONS));

export function icon(name: string): LucideIcon {
  return ICONS[name] ?? ListChecks;
}
