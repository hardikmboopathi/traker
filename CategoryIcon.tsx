import {
  Briefcase,
  Bus,
  CircleDollarSign,
  Droplets,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  ShoppingBag,
  ShoppingBasket,
  Utensils,
  Wallet,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { TransactionCategory, TransactionType } from '../types/expense';

const EXPENSE_ICONS: Record<string, LucideIcon> = {
  groceries: ShoppingBasket,
  house: Home,
  electricity: Zap,
  water: Droplets,
  transport: Bus,
  medical: HeartPulse,
  education: GraduationCap,
  shopping: ShoppingBag,
  food: Utensils,
  other: CircleDollarSign,
};

const INCOME_ICONS: Record<string, LucideIcon> = {
  salary: Wallet,
  business: Briefcase,
  pension: Landmark,
  other: CircleDollarSign,
};

interface CategoryIconProps {
  type: TransactionType;
  category: TransactionCategory;
  className?: string;
}

export function CategoryIcon({ type, category, className = 'w-5 h-5' }: CategoryIconProps) {
  const IconComponent =
    type === 'income'
      ? INCOME_ICONS[category] ?? Wallet
      : EXPENSE_ICONS[category] ?? CircleDollarSign;

  return <IconComponent className={className} aria-hidden="true" />;
}
