// Max-width centered wrapper used across the site.

import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
};

export default function Container({ children, className, size = "default" }: Props) {
  const max = size === "wide" ? "max-w-[1440px]" : size === "narrow" ? "max-w-3xl" : "max-w-container";
  return <div className={cn("mx-auto w-full px-5 sm:px-6 md:px-10", max, className)}>{children}</div>;
}
