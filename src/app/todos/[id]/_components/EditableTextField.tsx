"use client";

import { useState } from "react";
import IconButton from "@/components/ui/icon-button";
import EditIcon from "@/components/icons/EditIcon";

interface EditableTextFieldProps {
  className?: string,
  value: string;
  onSave?: (newValue: string) => void;
}

export default function EditableTextField({
  className = "",
  value,
  onSave,
}: EditableTextFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(value);

  const toggleEdit = () => {
    if (isEditing && onSave) {
      onSave(text);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div
      className={`flex gap-2 border-2 justify-between ${
        isEditing
          ? "border-primary border-dashed animate-pulse transition"
          : "border-onBackground"
      } ${className}`}
    >
      <input
        type="text"
        value={text}
        disabled={!isEditing}
        onChange={(e) => setText(e.target.value)}
        className="p-3 outline-0 truncate flex-1"
      />
      <IconButton
        icon={
          <EditIcon
            color="var(--onBackground)"
            className={isEditing ? "animate-pulse transition" : ""}
          />
        }
        onClick={toggleEdit}
      />
    </div>
  );
}
