import { Children, isValidElement, type ReactNode } from "react";
import { tv } from "tailwind-variants/lite";

const grid = tv({
  base: "grid",
  variants: {
    phone: { 1: "grid-cols-1", 2: "grid-cols-2" },
    columns: { 2: "phone:grid-cols-2", 3: "phone:grid-cols-3" },
    variant: {
      outlined: "gap-8",
      flat: "gap-x-16 gap-y-8 phone:gap-x-32 phone:gap-y-16",
    },
  },
});

export type CardGridProps = {
  /** Cards, one per cell. */
  children: ReactNode;
  /** Columns from 641px. Default 3. */
  columns?: 2 | 3;
  /** Columns on a phone. Default 2; 1 for cards with prose, e.g. projects. */
  phone?: 1 | 2;
  /** Match the cards: flat cards need more space between them. */
  variant?: "outlined" | "flat";
  /** Accessible name of the list. */
  label?: string;
};

export function CardGrid({ children, columns = 3, phone = 2, variant = "outlined", label }: CardGridProps) {
  return (
    <ul className={grid({ phone, columns, variant })} aria-label={label}>
      {Children.toArray(children).map((child, i) => (
        <li key={isValidElement(child) ? child.key : i} className="min-w-0">{child}</li>
      ))}
    </ul>
  );
}
