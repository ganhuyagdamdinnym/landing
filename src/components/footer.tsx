export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <span className="text-white font-black text-lg">S</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Shop.mn
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-md mb-4">
              Хиймэл оюун ухаант онлайн худалдааны платформ
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Холбоосууд</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Тусламж
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Бидний тухай
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Холбоо барих
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Хууль эрх зүй</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Үйлчилгээний нөхцөл
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Нууцлалын бодлого
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500">
            © 2026 Shop.MN Зохиогчийн эрх хуулиар хамгаалагдсан.
          </p>
          <div className="mt-4 md:mt-0 text-sm text-slate-500">
            Product of Infitech LLC
          </div>
        </div>
      </div>
    </footer>
  );
};
