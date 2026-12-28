import React from 'react';
import { X } from 'lucide-react';
import { POLICY_DOCS } from '../data/storeData';

interface PolicyModalProps {
  policyKey: string | null;
  onClose: () => void;
}

export function PolicyModal({ policyKey, onClose }: PolicyModalProps) {
  if (!policyKey || !POLICY_DOCS[policyKey]) return null;
  const doc = POLICY_DOCS[policyKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1528]/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E9F1] sticky top-0 bg-white">
          <h2 className="font-display font-bold text-xl text-[#0B1528]">{doc.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0B1528] hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-5">
          {doc.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-display font-bold text-base text-[#0B1528]">{section.heading}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
        <div className="px-6 py-4 border-t border-[#E4E9F1] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#0B1528] text-white text-sm font-semibold hover:bg-[#162747] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
