import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Download } from 'lucide-react';

export default function FriendshipCertificate({ names }) {
  const certificateRef = useRef(null);

  const downloadPDF = async () => {
    const element = certificateRef.current;
    if (!element) return;

    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`Friendship_Certificate_${names.friendName}.pdf`);
    } catch (error) {
      console.error("Could not generate PDF", error);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 p-4 bg-white shadow-2xl overflow-hidden relative"
        style={{ width: '800px', height: '565px', maxWidth: '100%' }}
      >
        <div 
          ref={certificateRef}
          className="w-full h-full border-8 border-double border-pink-400 p-8 flex flex-col items-center justify-center text-center relative bg-pink-50"
          style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}
        >
          {/* Decorative Corners */}
          <div className="absolute top-2 left-2 text-4xl text-pink-300">✦</div>
          <div className="absolute top-2 right-2 text-4xl text-pink-300">✦</div>
          <div className="absolute bottom-2 left-2 text-4xl text-pink-300">✦</div>
          <div className="absolute bottom-2 right-2 text-4xl text-pink-300">✦</div>

          <h1 className="text-5xl font-dancing font-bold text-pink-600 mb-2 uppercase tracking-wider">
            Certificate of Friendship
          </h1>
          <p className="text-gray-500 font-poppins uppercase tracking-widest text-sm mb-10">
            Official Document of Besties
          </p>

          <p className="text-xl font-poppins text-gray-700 italic mb-4">
            This certificate is proudly presented to
          </p>

          <h2 className="text-6xl font-pacifico text-purple-700 mb-8 border-b-2 border-purple-200 pb-4 px-12 inline-block">
            {names.friendName}
          </h2>

          <p className="text-lg font-poppins text-gray-700 max-w-lg mb-10 leading-relaxed">
            For outstanding achievements in being an absolutely amazing friend, tolerating my nonsense, and always being there through thick and thin.
          </p>

          <div className="flex justify-between w-full px-16 mt-4">
            <div className="text-center">
              <p className="text-2xl font-dancing font-bold text-pink-600 border-b border-pink-300 px-8 pb-2 mb-2">
                {names.userName}
              </p>
              <p className="text-sm font-poppins text-gray-500 uppercase tracking-widest">Certified By</p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-pink-100 rounded-full border-4 border-pink-300 flex items-center justify-center mx-auto mb-2 transform rotate-12 shadow-sm">
                <span className="text-4xl">❤️</span>
              </div>
              <p className="text-sm font-poppins text-gray-500 uppercase tracking-widest">Official Seal</p>
            </div>

            <div className="text-center">
              <p className="text-xl font-poppins text-gray-700 border-b border-pink-300 px-8 pb-3 mb-2 font-medium">
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
              <p className="text-sm font-poppins text-gray-500 uppercase tracking-widest">Date</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={downloadPDF}
        className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        <Download size={20} />
        Download Certificate as PDF
      </motion.button>
    </div>
  );
}
