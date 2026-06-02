import Logo from "/images/logo.svg";

const Navbar = () => {
  const navItems = [
    { title: "HOME PAGE", link: "#home" },
    { title: "CATEGORY", link: "#info" },
    { title: "GALLERY", link: "#gallery" },
    { title: "ABOUT US", link: "#about" },
  ];

  return (
    <nav className="nav">
      <div className="header-nav">
        <a href="#home" className="logo">
          <img src={Logo} alt="Porsche logo" />
        </a>

        <ul className="header-list">
          {navItems.map((item) => (
            <li className="header-link" key={item.title}>
              <a href={item.link}>{item.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;