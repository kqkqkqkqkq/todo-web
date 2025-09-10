export default function BackIcon({ className = 'w-6 h-6', color = 'currentColor', ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      {...props}
    >
      <path
        d="M44 18V14H42V10H40V8H38V6H34V4H30V2H18V4H14V6H10V8H8V10H6V14H4V18H2V30H4V34H6V38H8V40H10V42H14V44H18V46H30V44H34V42H38V40H40V38H42V34H44V30H46V18H44ZM24 26V34H22V32H20V30H18V28H16V26H14V22H16V20H18V18H20V16H22V14H24V22H36V26H24Z"
        fill={color}
      />
    </svg>
  );
}
