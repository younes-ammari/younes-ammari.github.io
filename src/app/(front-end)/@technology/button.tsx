"use client";

export default function Button({
  children,
  handleClick,
  className = '',
}: {
  children: React.ReactNode;
  handleClick?: () => void;
  className?: string;
}) {

    const onClick = () => {
        if (handleClick) {
        handleClick();
        }
    };


  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 ${className}`}
    >
      {children}
    </button>
  );
}