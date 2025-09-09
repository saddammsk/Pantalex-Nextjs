import Image from "next/image";
import Link from "next/link";
import ClientSwiper from "./components/ClientSwiper";
import ContactForm from "./components/ContactForm";
import TypingAnimation from "./components/TypingAnimation";

export const metadata = {
  title: 'Pantalex - Digital Transformation for Law Firms',
  description: 'We guide law firms and legal teams through digital transformation and AI integration. Get expert assistance with legal tech solutions and innovation.',
};

export default function Home() {
  return (
    <main className="w-full">
      <section id="hero-sec" className="pt-[120px] sm:pt-[150px] md:pt-[180px] lg:pt-[230px] pb-[100px] sm:pb-[150px] md:pb-[180px] lg:pb-[215px] bg-[url('/images/hero-banner.png')] bg-cover bg-no-repeat">
        <div className="text-center max-w-[796px] mx-auto px-4 sm:px-6">
          <TypingAnimation content={"staffed for what's next?"}/>
          <p className="text-base sm:text-[17px] md:text-[19px] mt-4 sm:mt-6 mb-6 sm:mb-10 font-medium text-black-1000 leading-[150%] max-w-[464px] mx-auto">
            We guide law firms and legal teams through digital transformation and AI integration.
          </p>
          <Link href="/#service-sec" className="inline-flex transition-all duration-300 hover:bg-black-1000/80 border border-black-1000 items-center mx-auto text-base sm:text-[17px] md:text-[19px] font-bold text-white bg-black-1000 rounded-full gap-4 sm:gap-[42px] py-3 sm:py-4 px-6 sm:px-8">
            Explore Our Services 
            <img src="/images/arrow-right.svg" alt="" />
          </Link>
        </div>
        <div id="why-sec" className=""></div>
      </section>
      <section   className="mt-[60px] sm:mt-[80px] md:mt-[100px] lg:mt-[116px] mb-[80px] sm:mb-[140px] md:mb-[145px] lg:mb-[108px] relative">
        <div className="max-w-[1320px] px-4 sm:px-5 mx-auto">
          <div  className="flex flex-col lg:flex-row gap-5">
            <div className="w-full lg:w-5/12">
              <h2  className="text-[32px] sm:text-[40px] md:text-[48px] leading-snug font-semibold mb-4 sm:mb-[26px] text-black-1000 tracking-[-1.44px]">Why Choose<br/> Pantalex</h2>
              <p className="text-base sm:text-[17px] md:text-[19px] text-gray-1100 max-w-[530px] font-medium leading-[150%]">Pantalex combines regulatory expertise, cutting-edge technology, and Swiss precision – tailored to the legal industry and your needs.</p>
            </div>
            <div  className="w-full lg:w-7/12 mt-8 lg:mt-0">
              <div className="lg:max-w-[663px] lg:ml-auto">
                <div className="bg-white mb-6 sm:mb-8 box rounded-[30px] sm:rounded-[40px] p-[1px] transition-all ease-in-out duration-500 hover:shadow-3xl">
                  <div className="bg-white rounded-[30px] sm:rounded-[40px] flex flex-col sm:flex-row items-center gap-4 sm:gap-[30px] py-6 sm:py-[26px] px-4 sm:pl-7 sm:pr-8">
                    <img src="/images/home-icon.svg" alt="" className="w-12 sm:w-auto" />
                    <div>
                      <h4 className="text-xl sm:text-2xl font-semibold text-black-1000 mb-2 tracking-[-0.72px]">Deep Legal & Tech Expertise</h4>
                      <p className="text-base sm:text-[17px] md:text-[19px] font-medium leading-[150%] text-gray-1100">We are a team of legal and tech enthusiats. That means we understand exactly what law firms need – and just as importantly, what they don't.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white mb-6 sm:mb-8 box rounded-[30px] sm:rounded-[40px] p-[1px] transition-all ease-in-out duration-500 hover:shadow-3xl">
                  <div className="bg-white rounded-[30px] sm:rounded-[40px] flex flex-col sm:flex-row items-center gap-4 sm:gap-[30px] py-6 sm:py-[26px] px-4 sm:pl-7 sm:pr-8">
                    <img src="/images/Insights.svg" alt="" className="w-12 sm:w-auto" />
                    <div>
                      <h4 className="text-xl sm:text-2xl font-semibold text-black-1000 mb-2 tracking-[-0.72px]">AI Research Partners</h4>
                      <p className="text-base sm:text-[17px] md:text-[19px] font-medium max-w-[385px] leading-[150%] text-gray-1100">Located in Zurich, we combine academic excellence with real-world reliability. Fast, responsive, and always close by.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white mb-6 sm:mb-8 box rounded-[30px] sm:rounded-[40px] p-[1px] transition-all ease-in-out duration-500 hover:shadow-3xl">
                  <div className="bg-white rounded-[30px] sm:rounded-[40px] flex flex-col sm:flex-row items-center gap-4 sm:gap-[30px] py-6 sm:py-[26px] px-4 sm:pl-7 sm:pr-8">
                    <img src="/images/Security.svg" alt="" className="w-12 sm:w-auto" />
                    <div>
                      <h4 className="text-xl sm:text-2xl font-semibold text-black-1000 mb-2 tracking-[-0.72px]">Data Security & Compliance</h4>
                      <p className="text-base sm:text-[17px] md:text-[19px] font-medium leading-[150%] text-gray-1100">Built for the Swiss legal sector: 100% compliant with the Swiss and cross-border data regulations.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full absolute lg:bottom-[-60px] left-0 -z-[1]">
          <img src="/images/curve-line.png" className="w-full" alt="" />
        </div>
      </section>
      <section id="service-sec">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5">
          <div className="bg-[url(/images/service-bg.png)] px-4 sm:px-8 md:px-14 bg-cover bg-no-repeat rounded-[20px] sm:rounded-[30px] md:rounded-[40px] pt-[50px] sm:pt-[70px] md:pt-[86px] pb-[80px] sm:pb-[110px] md:pb-[142px]">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-semibold text-white tracking-[-1.44px]">Services</h2>
              <p className="text-sm sm:text-base font-medium text-white max-w-[583px] mx-auto mt-4 sm:mt-8">Whether you're exploring AI opportunities or modernizing your internal operations – our services are built to meet the real-world demands of modern law firms.</p>
            </div>
            <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 mb-8 sm:mb-[42px]">
              <div className="w-full lg:w-5/12">
                <div className="bg-gray-1000 h-full rounded-[20px] sm:rounded-[30px] md:rounded-[40px] pt-8 sm:pt-10 md:pt-12 pb-10 px-4 sm:px-6 md:px-8 md:pr-10">
                  <div className="mb-5 sm:mb-[112px]">
                    <img src="/images/home-icon.svg" className="h-12 sm:h-[60px] md:h-[78px] mb-2" alt="" />
                    <h5 className="text-xl sm:text-2xl font-semibold text-black-1000 leading-[150%] tracking-[-0.72px]">Implementation & System Integration <span className="tracking-[-0.57px] block text-base sm:text-[17px] md:text-[19px]">For solutions that scale.</span></h5>
                  </div>
                  <p className="text-base sm:text-[17px] md:text-[19px] font-medium leading-[150%] text-gray-1100">We turn strategy into action - implementing tailored, secure tools and smarter processes.</p>
                </div>
              </div>
              <div className="w-full lg:w-7/12">
                <div className="bg-gray-1800 rounded-[20px] sm:rounded-[30px] md:rounded-[40px] pt-8 sm:pt-10 md:pt-12 px-4 sm:px-6 md:px-8">
                  <div>
                    <img src="/images/coding-icon.svg" className="h-12 sm:h-[60px] md:h-[78px] mb-2" alt="" />
                    <h5 className="text-xl sm:text-2xl font-semibold text-black-1000 leading-[150%] tracking-[-0.72px]">Strategy & Workflow Analysis <span className="tracking-[-0.57px] block text-base sm:text-[17px] md:text-[19px]">For solutions that scale.</span></h5>
                  </div>
                  <div className="flex flex-col sm:flex-row mt-5 sm:-mt-10 items-center gap-4 sm:gap-[18px]">
                    <p className="text-base sm:text-[17px] md:text-[19px] flex-1 font-medium leading-[150%] text-gray-1100">We turn strategy into action - implementing tailored, secure tools and smarter processes.</p>
                    <img src="/images/image-2.png" alt="" className="w-full sm:w-auto max-w-[200px] sm:max-w-none" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 mb-12 sm:mb-20">
              <div className="w-full lg:w-7/12">
                <div className="bg-gray-1200 pb-8 sm:pb-14 flex flex-col sm:flex-row items-center rounded-[20px] sm:rounded-[30px] md:rounded-[40px] pt-8 sm:pt-10 md:pt-12 px-4 sm:px-6 md:px-8">
                  <div className="w-full sm:w-auto">
                    <img src="/images/shield-icon.svg" className="h-12 sm:h-[60px] md:h-[78px] mb-2" alt="" />
                    <h5 className="text-xl sm:text-2xl font-semibold text-black-1000 leading-[150%] tracking-[-0.72px]">Legal Tech Trainings <span className="tracking-[-0.57px] block text-base sm:text-[17px] md:text-[19px]">For teams that deliver.</span></h5>
                    <p className="text-base sm:text-[17px] mt-5 md:mt-0 md:text-[19px] mb-6 sm:mb-8 font-medium leading-[150%] text-gray-1100">Together with the Europa Institut at the University of Zurich (EIZ) - the leading centres of expertise for European Law - we deliver practical, certified trainings that prepare your teams for legal tech and AI-enhanced work.</p>
                    <Link href="https://www.eiz.uzh.ch/EIZ/web/eiz/web.aspx?PageID=47&WPParams=43CCD7D4B5DDE6B7C2E0B1CDE1C8B6B7949693" className='text-sm sm:text-base min-w-[200px] sm:min-w-[230px] transition-all duration-300 hover:bg-black hover:text-white text-center font-bold rounded-full text-black-1000 leading-[140%] tracking-[-0.32px] inline-block py-3 sm:py-[13px] px-6 sm:px-8 border border-black-1000'>View Trainings</Link>
                  </div>
                  <img src="/images/home-img.png" alt="" className="w-full sm:w-auto max-w-[300px] sm:max-w-none mt-6 sm:mt-0" />
                </div>
              </div>
              <div className="w-full lg:w-5/12">
                <div className="bg-gray-1000 h-full rounded-[20px] sm:rounded-[30px] md:rounded-[40px] pt-8 pb-8 sm:pt-10 md:pt-12 px-4 sm:px-6 md:px-8 md:pr-10">
                  <div className="mb-5 sm:mb-20">
                    <img src="/images/wave-icon.svg" className="h-12 sm:h-[60px] md:h-[78px] md:mb-4" alt="" />
                    <h5 className="text-xl sm:text-2xl font-semibold text-black-1000 leading-[150%] tracking-[-0.72px]">Talent & Role Advisory <span className="tracking-[-0.57px] block text-base sm:text-[17px] md:text-[19px]">For talent that fits.</span></h5>
                  </div>
                  <p className="text-base sm:text-[17px] md:text-[19px] font-medium leading-[150%] text-gray-1100">We help law firms and legal departments understand which skills will matter tomorrow, assess how well their teams are positioned today, and make smarter hiring decisions for the future.</p>
                </div>
              </div>
            </div>
            <div className="text-center">
              <Link href="/#contact-sec" className="inline-flex items-center transition-all duration-300 hover:bg-gray-200 text-sm sm:text-base min-w-[200px] sm:min-w-[233px] mx-auto font-bold text-black bg-white rounded-full gap-4 sm:gap-[42px] py-3 sm:py-4 px-6 sm:px-8">Get in touch <img src="/images/black-right-arrow.svg" alt="" /></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-[50px] sm:mt-[60px] md:mt-[70px] lg:mt-[84px]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5">
          <div className="bg-black-1100 gap-4 sm:gap-[68px] pt-6 sm:pt-10 overflow-hidden px-4  sm:px-[54px] rounded-[20px] sm:rounded-[30px] md:rounded-[40px] flex flex-col lg:flex-row items-center justify-between">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-[32px] sm:text-[40px] md:text-5xl font-bold text-white leading-[130%]">5-Second Readiness Check</h2>
              <p className="text-base sm:text-[17px] md:mb-0 mb-5 md:text-[19px] font-medium text-white leading-[150%] max-w-[715px] mt-4 sm:mt-5">Drop your website URL, and our AI will instantly analyze key signals of your firm's digital maturity – from service visibility to innovation potential.</p>
            </div>
            <div className="card-border z-10 bg-black relative w-full max-w-[584px] -mb-10 sm:-mb-[45px] -mr-0 sm:-mr-3 shadow-4xl rounded-tl-[30px] sm:rounded-tl-[55px] p-2 sm:p-3">
              <form className="bg-black h-full w-full rounded-tl-[30px] sm:rounded-tl-[55px] pt-8 sm:pt-[71px] px-4 sm:pl-12 pb-16 md:pb-[126px]">
                <div className="max-w-[430px] relative z-10">
                  <input required type="text" className="border h-[50px] sm:h-[72px] border-white rounded-[30px] sm:rounded-[50px] text-sm sm:text-base font-bold text-gray-1300 placeholder:text-gray-1300 w-full px-4 sm:px-8" placeholder="www.yourwebsite.com" />
                  <button type="submit" className="flex cursor-pointer items-center justify-center text-sm sm:text-base mx-auto font-bold text-black bg-white rounded-full gap-2 py-3 sm:py-4 px-6 sm:px-8 min-w-[120px] mt-4 md:mt-auto sm:min-w-[149px] md:absolute  md:top-2 md:right-2">Check <img src="images/black-right-arrow.svg" alt="" /></button>
                </div>
              </form>
              <div className="absolute lg:h-auto h-full -top-6 sm:-top-10 -z-10 -left-6 sm:-left-10">
                <img src="/images/shadow.png" alt="" className="w-auto md:h-auto h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pt-[60px] sm:pt-[140px] md:pt-[160px] lg:pt-[180px] relative z-10 pb-[60px] sm:pb-[80px] md:pb-[100px] lg:pb-[111px]">
        <div className="max-w-[1004px] px-4 sm:px-5 mx-auto">
          <div className="text-center">
            <h2 className="text-[32px] leading-snug sm:text-[40px] md:text-[48px] font-semibold text-black-1200 tracking-[-1.44px]">Meet the Minds behind Your Success</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-8 sm:mt-12 md:mt-16 gap-8 sm:gap-10 md:gap-14">
            <div className="text-center">
              <div className="bg-white w-[150px] sm:w-[170px] md:w-[190px] mx-auto h-[150px] sm:h-[170px] md:h-[190px] mb-6 sm:mb-8 md:mb-11 rounded-[16px] sm:rounded-[19px] md:rounded-[22px] p-[10px] sm:p-[12px] md:p-[14px]">
              </div>
              <h4 className="text-xl sm:text-2xl font-semibold leading-[150%] text-black-1200">Ramona Schindler</h4>
              <h6 className="text-base sm:text-[17px] md:text-[19px] mb-6 sm:mb-8 font-medium leading-[150%] text-gray-1100">Product Development</h6>
              <Link href="https://www.linkedin.com/in/ramona-schindler/"><img src="/images/linkdin.svg" className="inline-block"></img></Link>
            </div>
            <div className="text-center">
              <div className="bg-white w-[150px] sm:w-[170px] md:w-[190px] mx-auto h-[150px] sm:h-[170px] md:h-[190px] mb-6 sm:mb-8 md:mb-11 rounded-[16px] sm:rounded-[19px] md:rounded-[22px] p-[10px] sm:p-[12px] md:p-[14px]">
                <img src="/images/profile-img.png" alt="" className="w-full h-full object-cover rounded-[12px] sm:rounded-[14px] md:rounded-[16px]" />
              </div>
              <h4 className="text-xl sm:text-2xl font-semibold leading-[150%] text-black-1200">Dr. iur. Michael Mayer</h4>
              <h6 className="text-base sm:text-[17px] md:text-[19px] mb-6 sm:mb-8 font-medium leading-[150%] text-gray-1100">Legal Innovation</h6>
              <Link href="https://www.linkedin.com/in/michael-mayerzrh"><img src="/images/linkdin.svg" className="inline-block"></img></Link>
            </div>
            <div className="text-center">
              <div className="bg-white w-[150px] sm:w-[170px] md:w-[190px] mx-auto h-[150px] sm:h-[170px] md:h-[190px] mb-6 sm:mb-8 md:mb-11 rounded-[16px] sm:rounded-[19px] md:rounded-[22px] p-[10px] sm:p-[12px] md:p-[14px]">
              </div>
              <h4 className="text-xl sm:text-2xl font-semibold leading-[150%] text-black-1200">Malin</h4>
              <h6 className="text-base sm:text-[17px] md:text-[19px] mb-6 sm:mb-8 font-medium leading-[150%] text-gray-1100">Designation</h6>
              <Link href="https://www.linkedin.com/in/malin-nystroem/"><img src="/images/linkdin.svg" className="inline-block"></img></Link>
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-1/2 -z-10 -translate-x-1/2">
          <img src="/images/curve-line2.png" alt="" className="w-full" />
        </div>
      </section>
      <section id="tech-sec" className="relative z-20 -mb-[100px] sm:-mb-[150px] md:-mb-[180px] lg:-mb-[213px]">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="w-full max-w-[1161px] absolute left-1/2 z-0 -translate-x-1/2 mx-auto -mt-[40px] sm:-mt-[50px] md:-mt-[60px] bg-gray-1900 rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-white h-[400px] sm:h-[500px] md:h-[600px] lg:h-[656px]">
          </div>
          <div className="w-full shadow-shadow-1000 px-4 sm:px-6 md:px-9 py-8 sm:py-[40px] md:py-[52px] z-10 relative rounded-[20px] sm:rounded-[30px] md:rounded-[40px] bg-white">
            <div className="w-full items-center grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="w-full">
                <Image
                  width={604}
                  height={553}
                  src={"/images/meet-slider-1.png"}
                  alt="testimonial"
                  className="w-full h-auto lg:h-[553px] object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px]"
                />
              </div>
              <ClientSwiper/>
            </div>
          </div>
        </div>
      </section>
      <section id="contact-sec" className="bg-black-1300 pt-[150px] sm:pt-[200px] md:pt-[250px] lg:pt-[283px] pb-[80px] sm:pb-[100px] md:pb-[122px]">
        <div className="max-w-[870px] px-4 sm:px-5 mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-semibold text-white tracking-[-1.44px]">Get in touch with us</h2>
            <p className="text-lg mt-1 sm:text-[24px] md:text-[28px] font-semibold text-white lg:mt-4">We're ready to assist with clarity and expertise.</p>
          </div>
          <ContactForm/>
        </div>
      </section>
    </main>
  );
}
