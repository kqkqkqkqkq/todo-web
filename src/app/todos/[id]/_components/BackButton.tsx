"use client";

import BackIcon from "@/components/icons/BackIcon";
import IconButton from "@/components/ui/icon-button";
import { useRouter } from "next/navigation";

export default function BackButton({
  color = "currentColor",
  className = "",
}: {
  color: string;
  className: string;
}) {
  const router = useRouter();
  return (
    <IconButton
      icon={<BackIcon color={color} className={className} />}
      onClick={router.back}
    />
  );
}
