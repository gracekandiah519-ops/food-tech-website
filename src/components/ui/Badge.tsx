import { ReactNode } from "react";

type BadgeVariant =
  | "seed"
  | "preseed"
  | "postseed"
  | "early"
  | "tech"
  | "segment"
  | "industry";

interface BadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  seed: "bg-blue-100 text-blue-800",
  preseed: "bg-amber-100 text-amber-800",
  postseed: "bg-indigo-100 text-indigo-800",
  early: "bg-gray-100 text-gray-700",
  tech: "bg-indigo-50 text-indigo-700 text-[0.65rem]",
  segment: "bg-amber-50 text-amber-700 text-[0.65rem]",
  industry: "bg-emerald-50 text-emerald-800 text-[0.65rem]",
};

export default function Badge({ variant, children }: BadgeProps) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
