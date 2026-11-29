import React from 'react';
import { INQUIRY_NATURE_OPTIONS } from '../data/inquiryOptions';

interface InquiryNatureFieldProps {
  inquiryType: string;
  customInquiryType: string;
  onInquiryTypeChange: (value: string) => void;
  onCustomInquiryTypeChange: (value: string) => void;
  labelClassName?: string;
  inputClassName?: string;
}

/**
 * Shared "Inquiry Nature" select dropdown with conditional free-text input when "Other" is selected.
 */
export const InquiryNatureField: React.FC<InquiryNatureFieldProps> = ({
  inquiryType,
  customInquiryType,
  onInquiryTypeChange,
  onCustomInquiryTypeChange,
  labelClassName = 'block text-[11px] font-mono uppercase tracking-wider text-[#F2F2F0] font-semibold mb-2',
  inputClassName = 'w-full px-4 py-3 bg-[#111214] border border-[#2A2D31] text-sm text-[#F2F2F0] focus:outline-none focus:border-[#D9383A] transition-colors'
}) => {
  const isOther = inquiryType === 'Other';

  return (
    <div>
      <label className={labelClassName}>Inquiry Nature</label>
      <select
        value={inquiryType}
        onChange={(e) => onInquiryTypeChange(e.target.value)}
        className={inputClassName}
      >
        {INQUIRY_NATURE_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {isOther && (
        <input
          type="text"
          required
          aria-label="Custom inquiry nature"
          placeholder="Specify your inquiry nature..."
          value={customInquiryType}
          onChange={(e) => onCustomInquiryTypeChange(e.target.value)}
          className={`${inputClassName} mt-2.5 placeholder-[#72757C]`}
        />
      )}
    </div>
  );
};
