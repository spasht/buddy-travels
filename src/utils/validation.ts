import { z } from 'zod';
import { isDateAfter, isDateOnOrAfter, isDateOnOrAfterToday } from './dateFormatter';

export const phoneSchema = z
  .string()
  .trim()
  .min(8, 'Please enter a valid mobile number')
  .max(18, 'Mobile number is too long')
  .regex(/^[+]?[0-9\s\-()]{8,18}$/, 'Please enter a valid phone number');

export const emailSchema = z
  .string()
  .trim()
  .email('Please enter a valid email address');

export const futureDateSchema = z
  .string()
  .min(1, 'Please select a travel date')
  .refine((val) => isDateOnOrAfterToday(val), {
    message: 'Travel date cannot be in the past',
  });

export const visaEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  mobile: phoneSchema,
  email: emailSchema,
  destination: z.string().min(1, 'Please select a destination country'),
  passportNationality: z.string().trim().min(2, 'Please enter your passport nationality'),
  countryOfResidence: z.string().trim().min(2, 'Please enter your country of residence'),
  intendedTravelDate: futureDateSchema,
  travelPurpose: z.enum(['Tourism', 'Business', 'Family Visit', 'Other'], {
    errorMap: () => ({ message: 'Please select your travel purpose' }),
  }),
  numberOfTravellers: z.coerce
    .number()
    .int()
    .min(1, 'At least 1 traveller is required')
    .max(50, 'Maximum 50 travellers per enquiry'),
  additionalRequirements: z.string().max(800).optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please acknowledge the assistance notice to proceed',
  }),
});

export const flightSegmentSchema = z.object({
  from: z.string().trim().min(2, 'Enter departure city'),
  to: z.string().trim().min(2, 'Enter arrival city'),
  date: futureDateSchema,
});

export const flightEnquirySchema = z
  .object({
    tripType: z.enum(['One Way', 'Round Trip', 'Multi-City']),
    departureCity: z.string().trim().min(2, 'Enter departure city'),
    arrivalCity: z.string().trim().min(2, 'Enter arrival city'),
    departureDate: futureDateSchema,
    returnDate: z.string().optional(),
    multiCitySegments: z.array(flightSegmentSchema).optional(),
    adults: z.coerce.number().int().min(1, 'At least 1 adult required').max(20),
    children: z.coerce.number().int().min(0).max(20),
    infants: z.coerce.number().int().min(0).max(10),
    cabinClass: z.enum(['Economy', 'Premium Economy', 'Business', 'First Class']),
    fullName: z.string().trim().min(2, 'Please enter your full name'),
    mobile: phoneSchema,
    email: emailSchema,
    additionalRequirements: z.string().max(800).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.infants > data.adults) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Number of infants cannot exceed number of adults',
        path: ['infants'],
      });
    }
    if (data.tripType === 'Round Trip') {
      if (!data.returnDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Please select a return date for a round trip',
          path: ['returnDate'],
        });
      } else if (!isDateOnOrAfter(data.returnDate, data.departureDate)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Return date must be on or after the departure date',
          path: ['returnDate'],
        });
      }
    }
    if (data.tripType === 'Multi-City') {
      if (!data.multiCitySegments || data.multiCitySegments.length < 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Please add at least one additional flight segment',
          path: ['multiCitySegments'],
        });
      }
    }
  });

export const hotelEnquirySchema = z
  .object({
    destination: z.string().trim().min(2, 'Please enter a destination'),
    checkInDate: futureDateSchema,
    checkOutDate: z.string().min(1, 'Please select a check-out date'),
    adults: z.coerce.number().int().min(1, 'At least 1 adult required').max(30),
    children: z.coerce.number().int().min(0).max(20),
    rooms: z.coerce.number().int().min(1, 'At least 1 room required').max(20),
    hotelCategory: z.string().min(1, 'Please select a hotel preference'),
    budget: z.string().max(100).optional(),
    fullName: z.string().trim().min(2, 'Please enter your full name'),
    mobile: phoneSchema,
    email: emailSchema,
    additionalRequirements: z.string().max(800).optional(),
  })
  .superRefine((data, ctx) => {
    if (!isDateAfter(data.checkOutDate, data.checkInDate)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Check-out date must be after the check-in date',
        path: ['checkOutDate'],
      });
    }
  });

export const cruiseEnquirySchema = z.object({
  cruiseDestination: z.string().min(1, 'Please select a cruise focus'),
  preferredDate: futureDateSchema,
  guests: z.coerce.number().int().min(1, 'At least 1 guest required').max(40),
  departurePort: z.string().trim().optional(),
  travelGroupType: z.string().optional(),
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  mobile: phoneSchema,
  email: emailSchema,
  notes: z.string().max(800).optional(),
});

export const customizedTourSchema = z.object({
  destination: z.string().min(1, 'Please choose a preferred destination'),
  departureCity: z.string().trim().min(2, 'Please enter your departure city'),
  preferredDate: futureDateSchema,
  flexibleDates: z.boolean(),
  adults: z.coerce.number().int().min(1, 'At least 1 adult required').max(50),
  children: z.coerce.number().int().min(0).max(30),
  duration: z.string().trim().min(1, 'Please choose or enter a preferred duration'),
  travelType: z.enum(['Family', 'Couple', 'Friends', 'Solo', 'Group']),
  budget: z.string().trim().max(120).optional().default(''),
  hotelPreference: z.string().trim().max(120).optional().default(''),
  additionalRequirements: z.string().max(800).optional(),
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  mobile: phoneSchema,
  email: emailSchema,
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please accept the enquiry acknowledgment to continue',
  }),
});

export type VisaEnquiryValues = z.infer<typeof visaEnquirySchema>;
export type FlightEnquiryValues = z.infer<typeof flightEnquirySchema>;
export type HotelEnquiryValues = z.infer<typeof hotelEnquirySchema>;
export type CruiseEnquiryValues = z.infer<typeof cruiseEnquirySchema>;
export type CustomizedTourValues = z.infer<typeof customizedTourSchema>;
