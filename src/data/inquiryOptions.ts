export const INQUIRY_NATURE_OPTIONS = [
  { value: 'City Planning / Master Plan', label: 'Statutory City Planning / GIS' },
  { value: 'Architectural Design Project', label: 'Architectural Practice & Design' },
  { value: 'Arbitration & Legal Practice', label: 'Arbitration & Legal Advisory' },
  { value: 'Academic Advisory & Lecture', label: 'Academic Leadership & Lecture' },
  { value: 'Property Valuation', label: 'Immovable Property Valuation' },
  { value: 'General Professional Inquiry', label: 'General Professional Inquiry' },
  { value: 'Other', label: 'Other (Specify)' }
] as const;

/**
 * Resolves the effective inquiry type label, substituting custom text when "Other" is selected.
 */
export function resolveInquiryNature(inquiryType: string, customInquiryType: string): string {
  if (inquiryType !== 'Other') return inquiryType;
  return customInquiryType.trim() || 'Other';
}
