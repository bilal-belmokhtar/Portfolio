import { Blocks, Bot, Building2, ShoppingCart, Store, User, Coins, Compass, Gamepad2, Globe, Handshake, Layers, Monitor, Palette, PiggyBank, Search, ShieldCheck, Smartphone, Sparkles, Target, Trees, Workflow, Zap, type LucideIcon } from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  palette: Palette,
  search: Search,
  blocks: Blocks,
  shield: ShieldCheck,
  zap: Zap,
  handshake: Handshake,
  globe: Globe,
  smartphone: Smartphone,
  monitor: Monitor,
  sparkles: Sparkles,
  bot: Bot,
  coins: Coins,
  target: Target,
  workflow: Workflow,
  compass: Compass,
  trees: Trees,
  gamepad: Gamepad2,
  piggy: PiggyBank,
  user: User,
  store: Store,
  building: Building2,
  cart: ShoppingCart,
  layers: Layers,
}

export default function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const Cmp = icons[name] ?? Sparkles
  return <Cmp size={size} strokeWidth={1.25} aria-hidden="true" />
}
