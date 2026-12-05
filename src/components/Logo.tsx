interface LogoProps {
  size?: number;
  className?: string;
}

const LOGO_SRC = '/turtle-logo.png';

export default function Logo({ size = 40, className = '' }: LogoProps) {
  return (
    <img
      src={LOGO_SRC}
      width={size}
      height={size}
      alt="The T.U.R.T.L.E. logo"
      className={`object-contain ${className}`}
    />
  );
}
