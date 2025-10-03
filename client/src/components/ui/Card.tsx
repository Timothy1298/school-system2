import { ReactNode } from "react";

interface CardProps {
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export default function Card({ title, children, footer, className }: CardProps) {
  return (
    <div className={`bg-gray-800 shadow-xl rounded-xl p-6 flex flex-col w-full max-w-full overflow-x-hidden ${className ?? ""}`}>
      {title && <h2 className="text-xl font-bold mb-4 text-gray-100">{title}</h2>}
      <div className="flex-1 text-gray-300">{children}</div>
      {footer && <div className="mt-6 border-t border-gray-700 pt-4 text-sm text-gray-400">{footer}</div>}
    </div>
  );
}