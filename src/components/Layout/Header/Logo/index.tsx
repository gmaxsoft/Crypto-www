import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
}

const Logo: React.FC<LogoProps> = ({ variant = "dark" }) => {
  const textColor =
    variant === "light"
      ? "text-midnight_text dark:text-white"
      : "text-white";

  return (
    <Link href="/" className="text-24 font-bold tracking-tight">
      <span className={textColor}>Crypto</span>
      <span className="text-primary">Go</span>
    </Link>
  );
};

export default Logo;
