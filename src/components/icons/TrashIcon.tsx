export default function TrashIcon({
  className = "w-6 h-6",
  color = "#AB2D25",
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M15 4.16667V3.33334H14.1666V2.5H13.3333V1.66667H12.5V0.833336H7.49996V1.66667H6.66663V2.5H5.83329V3.33334H4.99996V4.16667H1.66663V5.83334H3.33329V18.3333H4.16663V19.1667H15.8333V17.5H16.6666V5.83334H17.5V4.16667H15ZM6.66663 3.33334H7.49996V2.5H12.5V3.33334H13.3333V4.16667H6.66663V3.33334ZM15 17.5H4.99996V5.83334H15V17.5Z"
        fill={color}
      />
      <path d="M8.33329 7.5H6.66663V15.8333H8.33329V7.5Z" fill={color} />
      <path d="M13.3333 7.5H11.6666V15.8333H13.3333V7.5Z" fill={color} />
    </svg>
  );
}
