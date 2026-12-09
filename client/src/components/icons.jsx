// Icon registry: lets data files refer to lucide-react icons by name.
// Only the icons listed here are bundled.
import {
  Activity, BadgePercent, BarChart3, CalendarDays, Cloud, Code2, Compass, CreditCard,
  DatabaseBackup, Eye, FileCheck2, GitBranch, Globe, Layers, LayoutDashboard, LifeBuoy, Lock,
  Mail, MapPin, Megaphone, MousePointerClick, PackageCheck, PanelsTopLeft, PenTool, Plug,
  RefreshCw, Rocket, Search, Send, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone,
  Sparkles, Store, TrendingUp, Truck, UserRound, Workflow, Zap
} from "lucide-react";

export const icons = {
  Activity, BadgePercent, BarChart3, CalendarDays, Cloud, Code2, Compass, CreditCard,
  DatabaseBackup, Eye, FileCheck2, GitBranch, Globe, Layers, LayoutDashboard, LifeBuoy, Lock,
  Mail, MapPin, Megaphone, MousePointerClick, PackageCheck, PanelsTopLeft, PenTool, Plug,
  RefreshCw, Rocket, Search, Send, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone,
  Sparkles, Store, TrendingUp, Truck, UserRound, Workflow, Zap
};

// One stroke width everywhere keeps the icon style consistent.
export const ICON_STROKE = 1.75;

export function Icon({ name, size = 24, ...rest }) {
  const Component = icons[name] || Code2;
  return <Component size={size} strokeWidth={ICON_STROKE} aria-hidden="true" {...rest} />;
}
