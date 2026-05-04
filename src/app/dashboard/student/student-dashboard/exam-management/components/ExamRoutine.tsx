"use client";

import Image from "next/image";
import { Download } from "lucide-react";

export default function Class10SciencePDF_WatermarkMiddle() {
  return (
    <>
      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-area,
          .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>

      {/* PRINT AREA START */}
      <div
        className="print-area relative bg-white text-black overflow-hidden mx-auto"
        style={{
          width: "210mm",
          minHeight: "297mm",
          padding: "20mm",
        }}
      >
        {/* Header */}
        <div className="text-center relative z-10 mb-6">
          <Image
            src="/image/kbmhs-logo.png"
            alt="School Logo"
            width={100}
            height={100}
            className="mx-auto"
          />
          <h1 className="text-3xl font-bold mt-2 uppercase">
            কুমুল্লী বাচ্চু মিয়া মডেল হাই স্কুল
          </h1>
          <p className="text-base mt-1">কুমুল্লী, মানিকগঞ্জ সদর-মানিকগঞ্জ</p>
          <p className="text-xl font-semibold mt-2">
            দশম শ্রেণি – বিজ্ঞান বিভাগ
          </p>
          <p className="text-base mt-1">বার্ষিক পরীক্ষা রুটিন – ২০২৫</p>
        </div>

        {/* Table Wrapper */}
        <div className="relative">
          {/* Watermark */}
   <div className="pt-6 absolute inset-0 flex items-center justify-center z-0 opacity-[0.2] grayscale brightness-100 contrast-75">
  <Image
    src="/image/kbmhs-logo.png"
    alt="Watermark Logo"
    width={500}
    height={500}
  />
</div>



          {/* Routine Table */}
          <table className="relative z-10 w-full border text-sm table-auto">
            <thead className="bg-slate-100">
              <tr>
                <th className="border p-2">তারিখ</th>
                <th className="border p-2">বিষয়</th>
                <th className="border p-2">সময়</th>
                <th className="border p-2">কক্ষ</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["১২ জানুয়ারি ২০২৫", "বাংলা ১ম পত্র", "১০:০০ – ১২:০০", "১০২"],
                ["১৪ জানুয়ারি ২০২৫", "বাংলা ২য় পত্র", "১০:০০ – ১২:০০", "১০২"],
                ["১৬ জানুয়ারি ২০২৫", "ইংরেজি ১ম পত্র", "১০:০০ – ১২:০০", "২০৫"],
                ["১৮ জানুয়ারি ২০২৫", "ইংরেজি ২য় পত্র", "১০:০০ – ১২:০০", "২০৫"],
                ["২০ জানুয়ারি ২০২৫", "গণিত", "১০:০০ – ১২:০০", "৩০১"],
                ["২২ জানুয়ারি ২০২৫", "পদার্থবিজ্ঞান", "১০:০০ – ১২:০০", "৩০৫"],
                ["২৪ জানুয়ারি ২০২৫", "রসায়ন", "১০:০০ – ১২:০০", "৩০৬"],
                ["২৬ জানুয়ারি ২০২৫", "জীববিজ্ঞান", "১০:০০ – ১২:০০", "ল্যাব–১"],
                ["২৮ জানুয়ারি ২০২৫", "উচ্চতর গণিত", "১০:০০ – ১২:০০", "৩০৮"],
                ["৩০ জানুয়ারি ২০২৫", "বাংলাদেশ ও বিশ্বপরিচয়", "১০:০০ – ১২:০০", "২০১"],
                ["১ ফেব্রুয়ারি ২০২৫", "ধর্ম ও নৈতিক শিক্ষা", "১০:০০ – ১২:০০", "২০২"],
                [
                  "৩ ফেব্রুয়ারি ২০২৫",
                  "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
                  "১০:০০ – ১১:৩০",
                  "কম্পিউটার ল্যাব",
                ],
                [
                  "৫ ফেব্রুয়ারি ২০২৫",
                  "কৃষি শিক্ষা",
                  "১০:০০ – ১২:০০",
                  "ল্যাব–২",
                ],
              ].map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, i) => (
                    <td key={i} className="border p-2 text-center">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <p className="text-sm mt-3 text-center italic relative z-10">
          সকল পরীক্ষা সকাল ১০টায় শুরু হবে, নির্ধারিত কক্ষে উপস্থিত থাকতে হবে।
        </p>

        {/* Signature */}
        <div className="flex justify-between items-end mt-6 relative z-10">
          <div className="text-center">
            <Image
              src="/image/signature sujan.png"
              alt="SignatureP"
              width={100}
              height={40}
              className="mx-auto"
            />
            <div className="border-t w-32 mx-auto"></div>
            
            <p className="text-sm mt-1">শ্রেণি শিক্ষক</p>
          </div>

          <div className="text-center">
            {/* <Image
              src="/image/signature sujan.png"
              alt="Principal Signature"
              width={100}
              height={40}
              className="mx-auto"
            /> */}
            <p className="text-sm font-semibold mt-1">মোঃ সলিম উদ্দিন</p>
            <p className="text-xs">প্রধান শিক্ষক</p>
          </div>
        </div>
      </div>
      {/* PRINT AREA END */}

      {/* Download Button (Screen Only) */}
      <div className="mt-4 text-center print:hidden">
        <button
          onClick={() => window.print()}
          className="px-5 py-2 bg-indigo-600 text-white rounded flex gap-2 mx-auto"
        >
          <Download size={16} /> PDF ডাউনলোড করুন
        </button>
      </div>
    </>
  );
}
