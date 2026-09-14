import { Boxes, Cpu, Globe, Megaphone, Search, Users } from "lucide-react";

const MAP = {
  globe: Globe,
  users: Users,
  search: Search,
  megaphone: Megaphone,
  cpu: Cpu,
  boxes: Boxes,
};

export default function ServiceIcon({ name, className = "h-5 w-5" }) {
  const Icon = MAP[name] || Globe;
  return <Icon className={className} strokeWidth={1.75} />;
}
