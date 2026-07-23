export const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="relative group text-brandGray hover:text-white transition-colors duration-300">
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-px bg-clinicalMint transition-all duration-300 group-hover:w-full" />
  </a>
);