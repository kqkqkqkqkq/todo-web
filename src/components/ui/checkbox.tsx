import { useState } from "react";

interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export default function Checkbox({ checked = false, onChange }: CheckboxProps) {
  const [isChecked, setIsChecked] = useState(checked);

  const toggle = () => {
    setIsChecked(!isChecked);
    if (onChange) onChange(!isChecked);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`w-6 h-6 flex items-center flex-none justify-center rounded border-2 transition 
        ${
          isChecked
            ? "bg-background border-primary"
            : "bg-background border-onBackground"
        }`}
    >
      {isChecked && (
        <svg
          className="w-4 h-4 text-onBackground"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      )}
    </button>
  );
}
