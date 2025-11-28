import { Link } from "react-router";

interface Button1Props {
  label: string;
  className?: string;
  src: string;
}
const Button1 = ({
  label,
  className = "bg-africa-violet w-fit px-10 py-3 rounded-full text-white font-medium hover:bg-africa-violet/80 transition-all duration-300 ease-in-out",
  src,
}: Button1Props) => {
  return (
    <Link to={src} className={className}>
      {label}
    </Link>
  );
};

export default Button1;
