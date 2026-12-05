import {
  Boxes,
  DoorOpen,
  Factory,
  Package,
  Route,
  Truck,
  type LucideIcon,
} from "lucide-react";

/** Serializable icon keys so data can cross the server/client boundary. */
export const serviceIcons = {
  truck: Truck,
  boxes: Boxes,
  route: Route,
  package: Package,
  factory: Factory,
  door: DoorOpen,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof serviceIcons;
