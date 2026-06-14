import React from 'react';
import {
  LayoutGrid,
  Smartphone,
  Shirt,
  Home,
  Watch,
  BookOpen,
  Search,
  Heart,
  ShoppingBag,
  Settings,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  Edit,
  Save,
  PlusCircle,
  Check,
  Loader,
  ShoppingCart,
  User,
  MapPin,
  Phone,
  Bell,
  Star,
  ArrowRight,
  Sun,
  Moon,
  Info,
  ShieldAlert,
  CheckCircle2,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  FileText
} from 'lucide-react';

const icons = {
  LayoutGrid,
  Smartphone,
  Shirt,
  Home,
  Watch,
  BookOpen,
  Search,
  Heart,
  ShoppingBag,
  Settings,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  Edit,
  Save,
  PlusCircle,
  Check,
  Loader,
  ShoppingCart,
  User,
  MapPin,
  Phone,
  Bell,
  Star,
  ArrowRight,
  Sun,
  Moon,
  Info,
  ShieldAlert,
  CheckCircle2,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  FileText
};

export type IconType = keyof typeof icons;

export function LucideIcon({
  name,
  className = 'w-5 h-5',
  size
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const IconComponent = icons[name as IconType] || LayoutGrid;
  return <IconComponent className={className} size={size} />;
}
