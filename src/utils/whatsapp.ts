import { BUSINESS_CONFIG } from '../config/business';

export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || BUSINESS_CONFIG.whatsapp.defaultMessage;
  return `${BUSINESS_CONFIG.whatsapp.baseUrl}?text=${encodeURIComponent(text)}`;
}

export function openWhatsAppEnquiry(message: string): void {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function formatDestinationWhatsAppMessage(destinationName: string): string {
  return [
    'Hello Buddy Journey Travel,',
    '',
    `I would like to enquire about holiday options for ${destinationName}.`,
    'Please share customized travel planning details and next steps.',
    '',
    'Thank you.',
  ].join('\n');
}

export function formatQuickHolidayMessage(data: {
  destination: string;
  departureCity: string;
  travelDate: string;
  travellers: string;
}): string {
  return [
    'Hello Buddy Journey Travel,',
    '',
    'I would like to plan an international holiday.',
    `Destination: ${data.destination}`,
    `Departure City: ${data.departureCity}`,
    `Intended Travel Date: ${data.travelDate}`,
    `Number of Travellers: ${data.travellers}`,
    '',
    'Please share available holiday options and customized planning assistance.',
    '',
    'Thank you.',
  ].join('\n');
}

export function formatQuickVisaMessage(data: {
  destination: string;
  nationality: string;
  travelDate: string;
}): string {
  return [
    'Hello Buddy Journey Travel,',
    '',
    'I would like to enquire about visa & travel authorization assistance.',
    `Destination Country: ${data.destination}`,
    `Passport Nationality: ${data.nationality}`,
    `Intended Travel Date: ${data.travelDate}`,
    '',
    'Please share applicable requirements and the assistance process.',
    '',
    'Thank you.',
  ].join('\n');
}

export function formatFullVisaEnquiryMessage(data: {
  fullName: string;
  mobile: string;
  email: string;
  destination: string;
  passportNationality: string;
  countryOfResidence: string;
  intendedTravelDate: string;
  travelPurpose: string;
  numberOfTravellers: string | number;
  additionalRequirements?: string;
}): string {
  return [
    'Hello Buddy Journey Travel,',
    '',
    'I would like to enquire about visa assistance.',
    '',
    `Name: ${data.fullName}`,
    `Mobile: ${data.mobile}`,
    `Email: ${data.email}`,
    `Destination: ${data.destination}`,
    `Passport Nationality: ${data.passportNationality}`,
    `Country of Residence: ${data.countryOfResidence}`,
    `Travel Date: ${data.intendedTravelDate}`,
    `Travel Purpose: ${data.travelPurpose}`,
    `Number of Travellers: ${data.numberOfTravellers}`,
    `Additional Requirements: ${data.additionalRequirements?.trim() || 'None specified'}`,
    '',
    'Please share the applicable requirements, charges and assistance process.',
    '',
    'Thank you.',
  ].join('\n');
}

export function formatFlightEnquiryMessage(data: {
  tripType: string;
  segmentsText: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  children: number;
  infants: number;
  cabinClass: string;
  fullName: string;
  mobile: string;
  email: string;
  additionalRequirements?: string;
}): string {
  const lines = [
    'Hello Buddy Journey Travel,',
    '',
    'I would like to enquire about flight ticket booking.',
    '',
    `Trip Type: ${data.tripType}`,
    data.segmentsText,
    `Primary Departure Date: ${data.departureDate}`,
  ];
  if (data.returnDate) {
    lines.push(`Return Date: ${data.returnDate}`);
  }
  lines.push(
    `Passengers: ${data.adults} Adult(s), ${data.children} Child(ren), ${data.infants} Infant(s)`,
    `Preferred Cabin Class: ${data.cabinClass}`,
    `Name: ${data.fullName}`,
    `Mobile: ${data.mobile}`,
    `Email: ${data.email}`,
    `Additional Requirements: ${data.additionalRequirements?.trim() || 'None specified'}`,
    '',
    'Please share available flight options and quotation.',
    '',
    'Thank you.'
  );
  return lines.join('\n');
}

export function formatHotelEnquiryMessage(data: {
  destination: string;
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
  rooms: number;
  hotelCategory: string;
  budget?: string;
  fullName: string;
  mobile: string;
  email: string;
  additionalRequirements?: string;
}): string {
  return [
    'Hello Buddy Journey Travel,',
    '',
    'I would like to enquire about hotel accommodation options.',
    '',
    `Destination: ${data.destination}`,
    `Check-in Date: ${data.checkInDate}`,
    `Check-out Date: ${data.checkOutDate}`,
    `Guests: ${data.adults} Adult(s), ${data.children} Child(ren)`,
    `Rooms: ${data.rooms}`,
    `Preferred Category: ${data.hotelCategory}`,
    `Approximate Budget: ${data.budget?.trim() || 'Flexible / Discuss with team'}`,
    `Name: ${data.fullName}`,
    `Mobile: ${data.mobile}`,
    `Email: ${data.email}`,
    `Additional Requirements: ${data.additionalRequirements?.trim() || 'None specified'}`,
    '',
    'Please share suitable hotel options and rates.',
    '',
    'Thank you.',
  ].join('\n');
}

export function formatCruiseEnquiryMessage(data: {
  cruiseDestination: string;
  preferredDate: string;
  guests: string | number;
  departurePort?: string;
  travelGroupType?: string;
  fullName?: string;
  mobile?: string;
  email?: string;
  notes?: string;
}): string {
  const lines = [
    'Hello Buddy Journey Travel,',
    '',
    'I would like to enquire about cruise holiday travel.',
    '',
    `Cruise Focus: ${data.cruiseDestination}`,
    `Preferred Travel Date: ${data.preferredDate}`,
    `Number of Guests: ${data.guests}`,
  ];
  if (data.departurePort) lines.push(`Preferred Departure Port: ${data.departurePort}`);
  if (data.travelGroupType) lines.push(`Traveller Type: ${data.travelGroupType}`);
  if (data.fullName) lines.push(`Name: ${data.fullName}`);
  if (data.mobile) lines.push(`Mobile: ${data.mobile}`);
  if (data.email) lines.push(`Email: ${data.email}`);
  if (data.notes?.trim()) lines.push(`Additional Preferences: ${data.notes.trim()}`);
  lines.push(
    '',
    'Please confirm current cruise options, sailings, and travel planning details.',
    '',
    'Thank you.'
  );
  return lines.join('\n');
}

export function formatCustomizedTourMessage(data: {
  destination: string;
  departureCity: string;
  preferredDate: string;
  flexibleDates: boolean;
  adults: number;
  children: number;
  duration: string;
  travelType: string;
  budget: string;
  hotelPreference: string;
  additionalRequirements?: string;
  fullName: string;
  mobile: string;
  email: string;
}): string {
  return [
    'Hello Buddy Journey Travel,',
    '',
    'I would like to submit my customized tour package requirements.',
    '',
    '--- Trip Overview ---',
    `Preferred Destination: ${data.destination}`,
    `Departure City: ${data.departureCity}`,
    `Preferred Travel Date: ${data.preferredDate} (${data.flexibleDates ? 'Dates Flexible' : 'Fixed Dates'})`,
    '',
    '--- Travel Preferences ---',
    `Travellers: ${data.adults} Adult(s), ${data.children} Child(ren)`,
    `Preferred Trip Duration: ${data.duration}`,
    `Travel Type: ${data.travelType}`,
    `Approximate Budget: ${data.budget || 'Open to suggestions'}`,
    `Hotel Preferences: ${data.hotelPreference || 'Standard / Discuss options'}`,
    `Additional Requirements: ${data.additionalRequirements?.trim() || 'None specified'}`,
    '',
    '--- Contact Details ---',
    `Name: ${data.fullName}`,
    `Mobile: ${data.mobile}`,
    `Email: ${data.email}`,
    '',
    'Please get in touch to discuss a tailored holiday plan.',
    '',
    'Thank you.',
  ].join('\n');
}
