import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Award, Download, Printer, CheckCircle, Shield, Sparkles } from 'lucide-react';
import { CertificateData } from '../../types';

interface CertificateModalProps {
  certificate: CertificateData;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Generate text/html downloadable receipt
    const certText = `SKILLORA CERTIFICATE OF COMPLETION
======================================================
Certificate ID: ${certificate.certificateId}
Issued To: ${certificate.issuedTo}
Course: ${certificate.courseTitle}
Instructor: ${certificate.instructorName}
Date of Issuance: ${certificate.issuedDate}
Verification URL: ${certificate.verificationUrl}
======================================================
Skillora India-First Verified Outcome Framework
(c) 2026 Skillora EdTech Private Limited`;

    const blob = new Blob([certText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Skillora_Certificate_${certificate.certificateId}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative w-full max-w-3xl bg-[#121216] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[92vh]"
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/[0.08] bg-[#0D0D11] shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Award className="w-5 h-5 text-gold-400 shrink-0" />
            <span className="font-heading font-semibold text-xs sm:text-sm text-white truncate">
              Verified Certificate of Completion
            </span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={handlePrint}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors touch-manipulation"
              title="Print Certificate"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownload}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors touch-manipulation"
              title="Download Certificate"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors touch-manipulation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Printable Canvas Body */}
        <div className="p-6 sm:p-10 overflow-y-auto">
          <div
            ref={printRef}
            className="relative bg-gradient-to-b from-[#181820] to-[#0E0E12] border-2 border-gold-500/40 rounded-2xl p-8 sm:p-12 text-center shadow-2xl overflow-hidden"
          >
            {/* Corner Ornamental Accents */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold-400/60" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold-400/60" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold-400/60" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold-400/60" />

            {/* Crest & Platform Header */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500/20 via-brand-600/20 to-gold-500/10 border border-gold-400/40 flex items-center justify-center text-gold-400 shadow-glow-gold">
                <Award className="w-9 h-9" />
              </div>
            </div>

            <div className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold mb-1">
              Skillora Verified Credential
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Certificate of Completion
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              This officially certifies that
            </p>

            {/* Learner Name */}
            <div className="my-6">
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-300">
                {certificate.issuedTo}
              </div>
              <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-2" />
            </div>

            <p className="text-xs text-slate-400 max-w-lg mx-auto">
              has successfully satisfied all rigorous curriculum requirements, project deliverables, and module assessments for
            </p>

            {/* Course Title */}
            <h3 className="font-heading text-lg sm:text-xl font-bold text-white my-3 px-4 py-2 bg-white/[0.03] border border-white/[0.08] rounded-xl max-w-xl mx-auto">
              {certificate.courseTitle}
            </h3>

            {/* Verification & Signatures */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 mt-6 border-t border-white/[0.08] text-xs">
              <div>
                <div className="font-serif italic text-base text-slate-200 mb-1">
                  {certificate.instructorName}
                </div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">
                  Lead Instructor
                </div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <Shield className="w-6 h-6 text-emerald-400 mb-1" />
                <div className="font-mono text-[10px] text-emerald-400 font-semibold">
                  100% Outcome Verified
                </div>
                <div className="font-mono text-[9px] text-slate-500 mt-0.5">
                  ID: {certificate.certificateId}
                </div>
              </div>

              <div>
                <div className="font-mono text-slate-200 text-xs mb-1">
                  {certificate.issuedDate}
                </div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">
                  Date of Issuance
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/[0.08] bg-[#0D0D11]">
          <span className="font-mono text-[11px] text-slate-400">
            Official Credential Verification ID: <span className="text-white">{certificate.certificateId}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-xs text-white font-medium transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Record</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-xs text-white font-semibold transition-colors shadow-glow-purple"
            >
              Done
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
