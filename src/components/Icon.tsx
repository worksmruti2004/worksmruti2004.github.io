import { Cpu, Bot, Wifi, CircuitBoard, Wrench, GraduationCap, Code2, Cable, Plane, Trophy, Medal, Lightbulb, Users, Award, Boxes, type LucideIcon } from 'lucide-react';

const map: Record<string, LucideIcon> = { Cpu, Bot, Wifi, CircuitBoard, Wrench, GraduationCap, Code2, Cable, Plane, Trophy, Medal, Lightbulb, Users, Award, Boxes };

export function Icon({ name, className }: { name?: string | null; className?: string }) {
  const C = (name && map[name]) || Boxes;
  return <C className={className} aria-hidden="true" />;
}
