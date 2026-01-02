import { Link, NavLink, Outlet } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";

const SellerLayout = () => {
  const { setIsSeller } = useAppContext();

  const logout = () => {
    setIsSeller(false);
  };

  const sidebarLinks = [
    {
      name: "Add Product",
      path: "/seller",
      icon: assets.add_icon,
      alt: "Add product icon",
    },
    {
      name: "Product List",
      path: "/seller/product-list",
      icon: assets.product_list_icon,
      alt: "Product list icon",
    },
    {
      name: "Orders",
      path: "/seller/orders",
      icon: assets.order_icon,
      alt: "Orders icon",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white">
        <Link to="/" aria-label="Go to home page">
          <img
            src={assets.logo}
            alt="Company logo"
            className="cursor-pointer w-34 md:w-38"
          />
        </Link>
        <div className="flex items-center gap-5 text-gray-500">
          <p className="hidden sm:block">Hi! Admin</p>
          <button
            onClick={logout}
            className="border rounded-full text-sm px-4 py-1 hover:bg-gray-100 transition-colors"
            aria-label="Logout"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <nav className="md:w-64 w-16 border-r border-gray-300 bg-white">
          <ul className="pt-4">
            {sidebarLinks.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  end={item.path === "/seller"}
                  className={({ isActive }) =>
                    `flex items-center py-3 px-4 gap-3 transition-colors
                                        ${
                                          isActive
                                            ? "border-r-4 md:border-r-[6px] bg-indigo-500/10 border-primary/10 text-primary"
                                            : "hover:bg-gray-100/90 border-white"
                                        }`
                  }
                  aria-current={({ isActive }) =>
                    isActive ? "page" : undefined
                  }
                >
                  <img src={item.icon} alt={item.alt} className="w-7 h-7" />
                  <span className="md:block hidden">{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-4 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SellerLayout;
