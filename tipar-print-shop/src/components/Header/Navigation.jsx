import NavItem from "./NavItem.jsx";

function Navigation({ vertical = false, onNavigate }) {
  const navigationItems = [
    {
      label: "Главная",
      path: "/",
    },
    {
      label: "Продукция",
      path: "/catalog",
    },
  ];

  return (
    <nav
      className={vertical ? "flex flex-col gap-1" : "flex items-center gap-6"}
    >
      {navigationItems.map((item) => (
        <NavItem
          key={item.path}
          label={item.label}
          path={item.path}
          vertical={vertical}
          onClick={onNavigate}
        />
      ))}
    </nav>
  );
}

export default Navigation;
