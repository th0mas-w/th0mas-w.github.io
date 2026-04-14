const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Career", href: "#career" },
  { label: "Education", href: "#education" },
];

export default function NavBar() {
  return (
    <nav className="navbar">
      <a className="navbar-brand" href="#about">
        th0mas-w
      </a>
      <ul className="navbar-links">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
