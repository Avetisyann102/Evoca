import React from 'react';
import { IoLocationSharp } from "react-icons/io5";
import { CiCircleQuestion, CiGlobe, CiSearch } from "react-icons/ci";
import { GoMultiSelect } from "react-icons/go";
import { IoIosArrowDown } from "react-icons/io";

export default function Header() {
  return (
    <header className="w-full flex flex-col bg-white">

      <div className="h-15 flex justify-between items-center px-10 border-b border-gray-200">

        <div className="flex items-center gap-5 text-[13px] font-semibold">
          <a href="/" className="text-purple-700">Անհատ</a>
          <a href="/" className="hover:text-gray-500">Բիզնես</a>
          <a href="/" className="hover:text-gray-500">Ակնթարթային վճարումներ</a>
          <a href="/" className="hover:text-gray-500">Մեր մասին</a>
          <a href="/" className="hover:text-gray-500">Նորություններ</a>
          <a href="/" className="hover:text-gray-500">Բլոգ</a>
          <a href="/" className="hover:text-gray-500">Կարիերա</a>
        </div>

        <div className="flex items-center gap-8 text-[13px] font-semibold">
          <div className="flex items-center gap-2 text-purple-700 cursor-pointer">
            Առցանց հայտեր <IoIosArrowDown />
          </div>

          <div className="flex items-center gap-2 text-purple-700 cursor-pointer">
            Հետադարձ կապ <IoIosArrowDown />
          </div>

          <div className="flex items-center gap-3 text-black text-xl">
            <IoLocationSharp />
            <CiCircleQuestion />
            <CiGlobe />
            <CiSearch />
            <GoMultiSelect />
          </div>
        </div>
      </div>

      <div className="h-23.75 flex items-center justify-between px-12">

        <div className="text-[38px] font-bold tracking-tight">
            <p>e<span className="text-purple-700">v</span>oca</p>
        </div>

        <nav className="flex items-center gap-7 text-[15px] font-bold">
          <a href="/" className="hover:text-purple-700">Վարկեր</a>
          <a href="/" className="hover:text-purple-700">Քարտեր</a>
          <a href="/" className="hover:text-purple-700">Ավանդներ</a>
          <a href="/" className="hover:text-purple-700">Հաշիվներ</a>
          <a href="/" className="hover:text-purple-700">Փոխանցումներ</a>
          <a href="/" className="hover:text-purple-700">Արժեթղթեր</a>
          <a href="/" className="hover:text-purple-700">EvocaSALARY</a>
        </nav>

        <button className="bg-purple-700 hover:bg-purple-800 text-white font-bold px-6 py-3 rounded-full">
          EvocaONLINE
        </button>

      </div>
    </header>
  );
}
