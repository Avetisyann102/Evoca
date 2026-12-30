
import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-gray-600">

      <div className="mx-auto max-w-[1400px] px-8 py-12">

        <div className="grid grid-cols-4 gap-10">

          <div>
            <h1 className="mb-6 text-3xl font-bold text-[#252525]">
               <p>e<span className="text-purple-700">v</span>oca<span>BANK</span></p>
            </h1>

            <p className="mb-3 text-sm text-black">ք. Երևան, 0010, Հանրապետության 44/2</p>
            <p className="mb-3 text-sm text-black">Evocabank-ը վերահսկվում է Հայաստանի Հանրապետության Կենտրոնական բանկի կողմից</p>

            <p className="mb-5 text-sm text-grey-500">
              1990 - 2026, © ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ
            </p>

              <img
                src="https://www.evoca.am/img/temp/ita-logo.svg"
                alt="ITA"
                className="h-25 w-50 object-contain"
              />
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold text-[#252525]">
              Բանկի մասին
            </h3>

            <a href="https://www.evoca.am/hy/general-information-history-key-values" className="text-black mb-4 block text-sm hover:text-grey-500">Մեր մասին</a>
            <a href="https://www.evoca.am/hy/bank-management" className="text-black mb-4 block text-sm hover:text-grey-500">Ղեկավարություն</a>
            <a href="https://www.evoca.am/hy/shareholders" className="text-black mb-4 block text-sm hover:text-grey-500">Բաժնետերեր</a>
            <a href="https://www.evoca.am/hy/auditors-opinion" className="text-black mb-4 block text-sm hover:text-grey-500">Հաշվետվություններ</a>
            <a href="https://www.evoca.am/hy/legal-acts" className="text-black mb-4 block text-sm hover:text-grey-500">Իրավական ակտեր</a>
            <a href="https://www.evoca.am/hy/loans-to-individuals/housing-mortgage-loans-tariffs-terms-of-provision" className="text-black mb-4 block text-sm hover:text-grey-500">Սակագներ</a>
            <a href="https://www.evoca.am/hy/alienated-property" className="text-black mb-4 block text-sm hover:text-grey-500">Օտարվող գույք</a>
            <a href="https://www.evoca.am/hy/construction-companies" className="text-black mb-4 block text-sm hover:text-grey-500">Կառուցապատողներ</a>
            <a href="https://www.evoca.am/hy/partner-car-dealerships" className="text-black mb-4 block text-sm hover:text-grey-500">Գործընկեր ավտոսրահներ</a>
            <a href="https://www.evoca.am/hy/archive-terms-conditions-tariffs" className="text-black mb-4 block text-sm hover:text-grey-500">Սակագների արխիվ</a>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold text-[#252525]">
              Օգտակար հղումներ
            </h3>

            <a href="https://www.evoca.am/hy/customer-rights" className="text-black mb-4 block text-sm hover:text-grey-500">Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)</a>
            <a href="https://www.evoca.am/hy/customer-residency-criteria" className="text-black mb-4 block text-sm hover:text-grey-500">Հաճախորդի ռեզիդենտության չափանիշներ</a>
            <a href="https://www.evoca.am/hy/regulation" className="text-black mb-4 block text-sm hover:text-grey-500">Կարգավորում</a>
            <a href="https://www.evoca.am/hy/privacy-policy" className="text-black mb-4 block text-sm hover:text-grey-500">Գաղտնիության քաղաքականություն</a>
            <a href="https://www.evoca.am/hy/financial-mediator" className="text-black mb-4 block text-sm hover:text-grey-500">Ֆին. հաշտարար</a>
            <a href="https://www.evoca.am/hy/financial-crime-prevention" className="text-black mb-4 block text-sm hover:text-grey-500">Ֆինանսական հանցագործությունների կանխարգելում</a>
            <a href="https://www.evoca.am/hy/Links-for-the-Banks-Cardholders" className="text-black mb-4 block text-sm hover:text-grey-500">Հղումներ Բանկի քարտապանների համար</a>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold text-[#252525]">
              Այլ հղումներ
            </h3>

            <a href="https://www.evoca.am/hy/digital-services-evocaonline-online-banking" className="text-black mb-4 block text-sm hover:text-grey-500">EvocaONLINE</a>
            <a href="https://www.evoca.am/hy/personal-safe-boxes" className="text-black mb-4 block text-sm hover:text-grey-500">Պահատուփեր</a>
            <a href="https://www.evoca.am/hy/frequently-asked-questions" className="text-black mb-4 block text-sm hover:text-grey-500">Հաճախ տրվող հարցեր</a>
            <a href="https://www.evoca.am/hy/announcements" className="text-black mb-4 block text-sm hover:text-grey-500">Հայտարարություններ</a>
            <a href="https://www.evoca.am/hy/evoca-dibrary" className="text-black mb-4 block text-sm hover:text-grey-500">Dibrary</a>
            <a href="https://www.evoca.am/hy/booklets" className="text-black mb-4 block text-sm hover:text-grey-500">Բուկլետներ</a>
            <a href="https://www.evoca.am/hy/contact" className="text-black mb-4 block text-sm hover:text-grey-500">Հետադարձ կապ</a>
            <a href="https://www.evoca.am/hy/site-map" className="text-black mb-4 block text-sm hover:text-grey-500">Կայքի քարտեզ</a>
          </div>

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

          </div>
      </div>

    </footer>
  );
}
