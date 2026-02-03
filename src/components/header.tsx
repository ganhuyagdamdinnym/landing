import { Menu } from "lucide-react";

export const Header = () => {
  return (
    <nav className="sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer shrink-0 group">
          <img
            src="log.jpg"
            alt="Shopmn Logo"
            className="h-6 lg:h-8 w-auto object-contain"
          />
        </div>
        {/* Center Menu */}
        <div className="hidden md:flex items-center gap-10 text-sm lg:text-[15px] font-bold text-[#3f3f47]">
          <a
            href="#"
            className="hover:text-blue-600 transition-colors duration-200"
          >
            Үнийн мэдээлэл
          </a>
          <a
            href="#"
            className="hover:text-blue-600 transition-colors duration-200"
          >
            Тусламж
          </a>
        </div>

        {/* Right Buttons */}
        <div className="flex items-center gap-2 lg:gap-4">
          <button className="text-black  px-4 lg:px-7 py-2.5 rounded-xl text-sm font-bold hover:bg-[#1b1718]/10">
            Нэвтрэх
          </button>
          <button className="bg-[#638CFF] text-white px-4 lg:px-7 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-600 transition-all shadow-md shadow-blue-200">
            Бүртгүүлэх
          </button>
          {/* Mobile Menu Icon */}
          {/* <button className="md:hidden p-2 text-slate-600">
            <Menu size={24} />
          </button> */}
        </div>
      </div>
    </nav>
  );
};
