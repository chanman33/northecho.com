const sources = {
  color: "/header-logo-color.svg",
  reversed: "/header-logo-reversed.svg",
} as const;

export function Logo({ variant = "color" }: { variant?: keyof typeof sources }) {
  return (
    <img
      src={sources[variant]}
      alt="North Echo"
      width={171}
      height={32}
      className="block h-8 w-auto"
    />
  );
}
