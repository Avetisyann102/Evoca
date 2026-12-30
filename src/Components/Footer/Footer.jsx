
import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-gray-600">

      <div className="mx-auto max-w-[1400px] px-8 py-12">

        <div className="grid grid-cols-4 gap-10">

          <div>
            <h1 className="mb-6 text-3xl font-bold text-[#252525]">
              evoca<span className="text-red-600">.</span>
            </h1>

            <p className="mb-3 text-sm">+374 10 605555</p>
            <p className="mb-3 text-sm">info@evoca.am</p>

            <p className="mb-5 text-sm leading-6">
              ք. Երևան, 0010, Հանրապետության 44/2
            </p>

            <p className="mb-4 text-xs leading-5">
              Evocabank-ը վերահսկվում է Հայաստանի Հանրապետության Կենտրոնական բանկի կողմից
            </p>

            <p className="mb-5 text-xs font-semibold">
              1990 - 2026, © ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ
            </p>

              <img
                src="https://www.evoca.am/img/temp/ita-logo.svg"
                alt="ITA"
                className="h-25 w-50 object-contain"
              />

            <div className="mt-6 flex items-center gap-4">
              <p className="font-bold text-blue-800">VISA</p>
              <p className="font-bold text-red-600">Mastercard</p>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold text-[#252525]">
              Բանկի մասին
            </h3>

            <a href="https://www.evoca.am/hy/general-information-history-key-values" className="mb-4 block text-sm hover:text-red-600">Մեր մասին</a>
            <a href="https://www.evoca.am/hy/bank-management" className="mb-4 block text-sm hover:text-red-600">Ղեկավարություն</a>
            <a href="https://www.evoca.am/hy/shareholders" className="mb-4 block text-sm hover:text-red-600">Բաժնետերեր</a>
            <a href="https://www.evoca.am/hy/auditors-opinion" className="mb-4 block text-sm hover:text-red-600">Հաշվետվություններ</a>
            <a href="https://www.evoca.am/hy/legal-acts" className="mb-4 block text-sm hover:text-red-600">Իրավական ակտեր</a>
            <a href="https://www.evoca.am/hy/loans-to-individuals/housing-mortgage-loans-tariffs-terms-of-provision" className="mb-4 block text-sm hover:text-red-600">Սակագներ</a>
            <a href="https://www.evoca.am/hy/alienated-property" className="mb-4 block text-sm hover:text-red-600">Օտարվող գույք</a>
            <a href="https://www.evoca.am/hy/construction-companies" className="mb-4 block text-sm hover:text-red-600">Կառուցապատողներ</a>
            <a href="https://www.evoca.am/hy/partner-car-dealerships" className="mb-4 block text-sm hover:text-red-600">Գործընկեր ավտոսրահներ</a>
            <a href="https://www.evoca.am/hy/archive-terms-conditions-tariffs" className="mb-4 block text-sm hover:text-red-600">Սակագների արխիվ</a>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold text-[#252525]">
              Օգտակար հղումներ
            </h3>

            <a href="https://www.evoca.am/hy/customer-rights" className="mb-4 block text-sm hover:text-red-600">Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)</a>
            <a href="https://www.evoca.am/hy/customer-residency-criteria" className="mb-4 block text-sm hover:text-red-600">Հաճախորդի ռեզիդենտության չափանիշներ</a>
            <a href="https://www.evoca.am/hy/regulation" className="mb-4 block text-sm hover:text-red-600">Կարգավորում</a>
            <a href="https://www.evoca.am/hy/privacy-policy" className="mb-4 block text-sm hover:text-red-600">Գաղտնիության քաղաքականություն</a>
            <a href="https://www.evoca.am/hy/financial-mediator" className="mb-4 block text-sm hover:text-red-600">Ֆին. հաշտարար</a>
            <a href="https://www.evoca.am/hy/financial-crime-prevention" className="mb-4 block text-sm hover:text-red-600">Ֆինանսական հանցագործությունների կանխարգելում</a>
            <a href="https://www.evoca.am/hy/Links-for-the-Banks-Cardholders" className="mb-4 block text-sm hover:text-red-600">Հղումներ Բանկի քարտապանների համար</a>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold text-[#252525]">
              Այլ հղումներ
            </h3>

            <a href="https://www.evoca.am/hy/digital-services-evocaonline-online-banking" className="mb-4 block text-sm hover:text-red-600">EvocaONLINE</a>
            <a href="https://www.evoca.am/hy/personal-safe-boxes" className="mb-4 block text-sm hover:text-red-600">Պահատուփեր</a>
            <a href="https://www.evoca.am/hy/frequently-asked-questions" className="mb-4 block text-sm hover:text-red-600">Հաճախ տրվող հարցեր</a>
            <a href="https://www.evoca.am/hy/announcements" className="mb-4 block text-sm hover:text-red-600">Հայտարարություններ</a>
            <a href="https://www.evoca.am/hy/evoca-dibrary" className="mb-4 block text-sm hover:text-red-600">Dibrary</a>
            <a href="https://www.evoca.am/hy/booklets" className="mb-4 block text-sm hover:text-red-600">Բուկլետներ</a>
            <a href="https://www.evoca.am/hy/contact" className="mb-4 block text-sm hover:text-red-600">Հետադարձ կապ</a>
            <a href="https://www.evoca.am/hy/site-map" className="mb-4 block text-sm hover:text-red-600">Կայքի քարտեզ</a>
          </div>

        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-gray-200 pt-6">
          <p className="text-sm font-semibold">Հետևեք մեզ՝</p>
          <a href="https://www.facebook.com/evocabank" className="text-sm hover:text-red-600">Facebook</a>
          <a href="https://www.instagram.com/evocabank/" className="text-sm hover:text-red-600">Instagram</a>
          <a href="https://www.youtube.com/" className="text-sm hover:text-red-600">YouTube</a>
          <a href="https://www.linkedin.com/" className="text-sm hover:text-red-600">LinkedIn</a>
        </div>

      </div>

      <div className="bg-[#f5f5f5] px-8 py-6">
        <div className="mx-auto max-w-[1400px]">

          <div className="flex items-center justify-between gap-8">

            <p className="flex-1 text-xs leading-6 text-gray-500">
              Հարգելի' այցելու, Կայքի որեւէ տեղեկատվության վերաբերյալ տարբեր
              լեզուներում անհամապատասխանություն, ինչպես նաեւ ռուսերեն եւ
              անգլերեն լեզուներում ոչ ամբողջական նյութ տեսնելու դեպքում
              խնդրում ենք առաջնորդվել հայերեն տարբերակով: "Էվոկաբանկ" ԲԲԸ-ն
              պատասխանատվություն չի կրում իր ինտերնետային կայքում հղված այլ
              անձանց ինտերնետային կայքերի բովանդակության ստույգության եւ
              արժանահավատության, այնտեղ տեղադրված գովազդների, ինչպես նաեւ
              երրորդ անձանց կողմից այդ կայքերում տեղադրված տեղեկատվության
              օգտագործման հնարավոր հետեւանքների համար.
            </p>

            <div className="flex w-[210px] shrink-0 flex-wrap items-center justify-center gap-3">

              <img
                src="https://www.evoca.am/img/temp/partners/partner-1.png"
                alt="Partner 1"
                className="h-7 w-10 object-contain"
              />

              <img
                src="https://www.evoca.am/img/temp/partners/partner-2.png"
                alt="Partner 2"
                className="h-7 w-10 object-contain"
              />

              <img
                src="https://www.evoca.am/img/temp/partners/partner-6.png"
                alt="Partner 3"
                className="h-7 w-10 object-contain"
              />

              <img
                src="https://www.evoca.am/img/temp/partners/partner-3.png"
                alt="Partner 4"
                className="h-7 w-10 object-contain"
              />

              <img
                src="https://www.evoca.am/img/temp/partners/partner-4.png"
                alt="Partner 5"
                className="h-7 w-10 object-contain"
              />

              <img
                src="https://www.evoca.am/img/temp/partners/partner-5-new.png"
                alt="Partner 6"
                className="h-7 w-10 object-contain"
              />

              <img
                src="https://www.evoca.am/img/temp/partners/partner-7.png"
                alt="Partner 7"
                className="h-7 w-10 object-contain"
              />

            </div>

          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-300 pt-4 text-xs text-gray-500">
            <p>1990 - 2026, © ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ</p>
            <p>Evocabank</p>
          </div>

        </div>
      </div>

    </footer>
  );
}
