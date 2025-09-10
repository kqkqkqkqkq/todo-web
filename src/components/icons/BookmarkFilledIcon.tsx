export default function BookmarkFilledIcon({
  className = "w-6 h-6",
  ...props
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="48"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      {...props}
    >
      <path
        xmlns="http://www.w3.org/2000/svg"
        d="M25.3334 2.66668V1.33334H6.66671V2.66668H5.33337V30.6667H6.66671V29.3333H8.00004V28H9.33337V26.6667H10.6667V25.3333H12V24H13.3334V22.6667H14.6667V21.3333H17.3334V22.6667H18.6667V24H20V25.3333H21.3334V26.6667H22.6667V28H24V29.3333H25.3334V30.6667H26.6667V2.66668H25.3334ZM24 24H22.6667V22.6667H21.3334V21.3333H20V20H18.6667V18.6667H13.3334V20H12V21.3333H10.6667V22.6667H9.33337V24H8.00004V5.33334H9.33337V4.00001H22.6667V5.33334H24V24Z"
        fill="black"
      />
    </svg>
  );
}
