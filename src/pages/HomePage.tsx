import { Header } from "../components/header";
import { Footer } from "../components/footer";

const AboutPage = () => {
  const team = [
    { name: "Э. Санчир", role: "Chief Executive Officer" },
    { name: "Т. Анхбаяр", role: "Chief Operating Officer" },
    { name: "Б. Билгүүн", role: "Chief Information Officer" },
    { name: "Э. Эрмүүн", role: "Chief Technology Officer" },
    { name: "Г. Энхмаа", role: "Chief Product Design Officer" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <Header />

      {/* Hero Section Container with Grid Background */}
      <div className="relative isolate">
        {/* Background Grid Pattern - Enlarged to 120px */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-white">
          <svg
            className="absolute inset-0 top-40 h-full w-full stroke-gray-300/50 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="grid-pattern-large"
                width="180"
                height="180"
                x="50%"
                y="-1"
                patternUnits="userSpaceOnUse"
              >
                <path d="M.5 180V.5H180" fill="none" />
              </pattern>
            </defs>
            <rect
              width="100%"
              height="100%"
              strokeWidth="0"
              fill="url(#grid-pattern-large)"
            />
          </svg>
        </div>

        {/* Hero Section Content */}
        <div className="mx-auto max-w-7xl px-6 pt-24 pb-14 sm:pt-30 lg:px-8 lg:pt-24">
          <div className="mx-auto max-w-2xl gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center">
            <div className="relative w-full lg:max-w-xl lg:shrink-0 xl:max-w-2xl text-black">
              <h1 className="text-5xl font-bold text-pretty sm:text-6xl font-gilroy">
                Бид цахим худалдааг <br />
                <span className="text-blue-600">илүү хялбар</span> болгодог
              </h1>
              <p className="mt-8 text-lg font-medium text-pretty text-[#71717b] font-gilroy sm:max-w-md sm:text-xl/7.5 lg:max-w-none">
                Бид хүн бүрт өөрийн онлайн дэлгүүрээ үүсгэн бүтээгдэхүүнээ
                борлуулах боломжийг олгодог цахим худалдааны платформыг
                хөгжүүлдэг. Манай систем нь бизнес эрхлэгчдэд дижитал орчинд
                хялбар, хурдан, найдвартай аргаар борлуулалтаа өсгөх шийдлийг
                санал болгодог.
              </p>
            </div>

            <div className="mt-14 flex justify-end gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0">
              <div className="ml-auto w-44 flex-none space-y-8 pt-32 sm:ml-0 sm:pt-80 lg:order-last lg:pt-36 xl:order-0 xl:pt-80">
                <div className="relative">
                  <img
                    alt="Product delivery"
                    src="https://cdn.shop.mn/landing/about-5.webp"
                    className="aspect-2/3 w-full rounded-xl bg-zinc-900/5 object-cover shadow-lg"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-zinc-900/10 ring-inset"></div>
                </div>
              </div>
              <div className="mr-auto w-44 flex-none space-y-8 sm:mr-0 sm:pt-52 lg:pt-36">
                <div className="relative">
                  <img
                    alt="Product delivery"
                    src="https://cdn.shop.mn/landing/about-2.webp"
                    className="aspect-2/3 w-full rounded-xl bg-zinc-900/5 object-cover shadow-lg"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-zinc-900/10 ring-inset"></div>
                </div>
                <div className="relative">
                  <img
                    alt="Product delivery"
                    src="https://cdn.shop.mn/landing/about-1.webp"
                    className="aspect-2/3 w-full rounded-xl bg-zinc-900/5 object-cover shadow-lg"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-zinc-900/10 ring-inset"></div>
                </div>
              </div>
              <div className="w-44 flex-none space-y-8 pt-32 sm:pt-0">
                <div className="relative">
                  <img
                    alt="Product delivery"
                    src="https://cdn.shop.mn/landing/about-4.webp"
                    className="aspect-2/3 w-full rounded-xl bg-zinc-900/5 object-cover shadow-lg"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-zinc-900/10 ring-inset"></div>
                </div>
                <div className="relative">
                  <img
                    alt="Product delivery"
                    src="https://cdn.shop.mn/landing/about-6.webp"
                    className="aspect-2/3 w-full rounded-xl bg-zinc-900/5 object-cover shadow-lg"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-zinc-900/10 ring-inset"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Бидний зорилго Section */}
      <section className="py-24 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-semibold font-gilroy text-black">
                Бидний зорилго
              </h2>
              <div className="space-y-6 text-[#71717b] font-medium text-base sm:text-xl/8 text-justify">
                <p>
                  Манай баг хүн бүрт цахим худалдаанд оролцох, өөрийн онлайн
                  дэлгүүрээ эхлүүлэх боломжийг олгож, бизнесээ амжилттай
                  явуулахад нь дэмжлэг үзүүлдэг. Манай зорилго бол худалдааг
                  илүү хүртээмжтэй, хялбар, үр дүнтэй болгоход оршдог.
                </p>
                <p>
                  Бид борлуулагчдынхаа өсөлт, амжилтыг нэн тэргүүнд тавьдаг.
                  Манай системийн ухаалаг шийдлүүд нь өдөр тутмын үйл ажиллагааг
                  автоматжуулж, илүү их борлуулалт хийх боломжийг нээдэг. Цаашид
                  ч бид шинэчлэл хийж, хэрэглэгч төвтэй үйлчилгээгээр салбараа
                  тэргүүлнэ.
                </p>
              </div>
            </div>

            <div className="space-y-10 lg:pl-12 lg:border-l lg:border-slate-200">
              <div className="group p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300">
                <h3 className="text-4xl md:text-5xl font-semibold text-black mb-2 group-hover:text-blue-600 transition-colors">
                  1,000+
                </h3>
                <p className="text-[#71717b] font-gilroy font-medium text-base/7">
                  Энэ ондоо 1,000+ дэлгүүртэй болох
                </p>
              </div>

              <div className="group p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300">
                <h3 className="text-4xl md:text-5xl font-semibold text-black mb-2 group-hover:text-blue-600 transition-colors">
                  100,000+
                </h3>
                <p className="text-[#71717b] font-gilroy font-medium text-base/7">
                  Энэ ондоо 100,000+ захиалга бүртгэх
                </p>
              </div>

              <div className="group p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300">
                <h3 className="text-4xl md:text-5xl font-semibold text-black mb-2 group-hover:text-blue-600 transition-colors">
                  800+
                </h3>
                <p className="text-[#71717b] font-gilroy font-medium text-base/7">
                  Шинэ хэрэглэгчтэй болох
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="w-full h-[400px] md:h-[600px] rounded-[2rem] overflow-hidden shadow-2xl ">
          <img
            src="https://cdn.shop.mn/landing/about-wide.webp"
            alt="Shopmn Dashboard Preview"
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Team Section */}
      <section className="py-24 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 flex flex-col gap-4">
            <h2 className="text-4xl md:text-5xl font-semibold font-gilroy text-black">
              Манай баг
            </h2>
            <p className="text-[#71717b] font-medium text-base sm:text-xl/8 max-w-2xl mx-auto text-justify">
              Бид хийж буй ажилдаа чин сэтгэлээсээ хайртай, хэрэглэгч бүртээ
              хамгийн шилдэг үр дүнг хүргэхийн төлөө тууштай зүтгэдэг эрч хүчтэй
              хамт олон.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12">
            {team.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative w-28 h-28 md:w-36 md:h-36 mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
                  <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-purple-50 rounded-full flex items-center justify-center border-4 border-white shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300 overflow-hidden">
                    <img
                      src={`https://i.pravatar.cc/150?img=${index + 1}`}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="font-semibold text-black font-gilroy tracking-tight mb-2 sm-text-xl/7 text-2xl transition-colors">
                  {member.name}
                </h3>
                <p className="text-base sm:text-sm/6 font-medium text-[#71717b]">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
