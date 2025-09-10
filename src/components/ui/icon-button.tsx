import { ReactElement } from "react";

interface IconButtonProps {
  icon: ReactElement;
  onClick?: () => void;
  className?: string;
}

export default function IconButton({
  icon,
  onClick,
  className = "",
}: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center cursor-pointer transition ${className}`}
    >
      {icon}
    </button>
  );
}
