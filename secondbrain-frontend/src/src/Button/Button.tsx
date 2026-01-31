import type { ReactElement } from "react";

interface ButtonProps{
    variant: "primary" | "secondary";
    text: string,
  startIcon?: ReactElement,
  onClick?: () => void;
}

const variantClasses = {
  primary:
    "bg-purple-600 text-white px-4 py-2 rounded-md flex items-center gap-2",
  secondary:
    "bg-slate-200 text-purple-400 px-4 py-2 rounded-md flex items-center gap-2",
};
const Button = ({variant ,text,startIcon,onClick }:ButtonProps) => {
  return (
      <button onClick={onClick} className={variantClasses[variant] + "cursor-pointer "}>
          {startIcon}
          {text}
    </button>
  )
}

export default Button