import React, { useState } from 'react';
import { MessageCircle, Calendar, Users, MapPin, CheckCircle2 } from 'lucide-react';
import { DOMESTIC_DESTINATIONS, INTERNATIONAL_DESTINATIONS } from '../../config/destinations';
import { VISA_SERVICES } from '../../config/visaServices';
import { getTodayInputDate, isDateAfter, isDateOnOrAfterToday } from '../../utils/dateFormatter';
import {
  formatCruiseEnquiryMessage,
  formatHotelEnquiryMessage,
  formatQuickHolidayMessage,
  formatQuickVisaMessage,
  openWhatsAppEnquiry,
} from '../../utils/whatsapp';
import { TravelEnquiryTabs, type EnquiryTabId } from './TravelEnquiryTabs';

export const TravelEnquiryWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<EnquiryTabId>('holidays');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const today = getTodayInputDate();

  // Holidays state
  const [holDest, setHolDest] = useState('Dubai');
  const [holFrom, setHolFrom] = useState('');
  const [holDate, setHolDate] = useState('');
  const [holTravellers, setHolTravellers] = useState('2 Adults');

  // Visa state
  const [visaDest, setVisaDest] = useState('Dubai Tourist Visa');
  const [visaNationality, setVisaNationality] = useState('');
  const [visaDate, setVisaDate] = useState('');

  // Flights state
  const [fltFrom, setFltFrom] = useState('');
  const [fltTo, setFltTo] = useState('');
  const [fltDate, setFltDate] = useState('');
  const [fltPax, setFltPax] = useState('2 Passengers');

  // Hotels state
  const [htlDest, setHtlDest] = useState('');
  const [htlCheckIn, setHtlCheckIn] = useState('');
  const [htlCheckOut, setHtlCheckOut] = useState('');
  const [htlGuests, setHtlGuests] = useState('2 Guests');

  // Cruises state
  const [crsDest, setCrsDest] = useState('Genting Cruise Singapore');
  const [crsDate, setCrsDate] = useState('');
  const [crsGuests, setCrsGuests] = useState('2 Guests');

  const handleTabChange = (tab: EnquiryTabId) => {
    setActiveTab(tab);
    setErrorMsg('');
    setFeedbackMsg('');
  };

  const triggerSuccess = (message: string, label: string) => {
    setErrorMsg('');
    setFeedbackMsg(`Opening WhatsApp with your ${label} enquiry...`);
    openWhatsAppEnquiry(message);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setFeedbackMsg('');

    if (activeTab === 'holidays') {
      if (!holFrom.trim()) {
        setErrorMsg('Please enter your departure city.');
        return;
      }
      if (!holDate || !isDateOnOrAfterToday(holDate)) {
        setErrorMsg('Please choose a valid upcoming travel date.');
        return;
      }
      triggerSuccess(
        formatQuickHolidayMessage({
          destination: holDest,
          departureCity: holFrom.trim(),
          travelDate: holDate,
          travellers: holTravellers,
        }),
        'holiday'
      );
      return;
    }

    if (activeTab === 'visa') {
      if (!visaNationality.trim()) {
        setErrorMsg('Please enter your passport nationality.');
        return;
      }
      if (!visaDate || !isDateOnOrAfterToday(visaDate)) {
        setErrorMsg('Please choose a valid intended travel date.');
        return;
      }
      triggerSuccess(
        formatQuickVisaMessage({
          destination: visaDest,
          nationality: visaNationality.trim(),
          travelDate: visaDate,
        }),
        'visa assistance'
      );
      return;
    }

    if (activeTab === 'flights') {
      if (!fltFrom.trim() || !fltTo.trim()) {
        setErrorMsg('Please enter both departure and destination cities.');
        return;
      }
      if (!fltDate || !isDateOnOrAfterToday(fltDate)) {
        setErrorMsg('Please choose a valid departure date.');
        return;
      }
      const msg = [
        'Hello Buddy Journey Travel,',
        '',
        'I would like to enquire about flight tickets.',
        `Departure City: ${fltFrom.trim()}`,
        `Destination City: ${fltTo.trim()}`,
        `Departure Date: ${fltDate}`,
        `Number of Passengers: ${fltPax}`,
        '',
        'Please share available flight options and quotation.',
        '',
        'Thank you.',
      ].join('\n');
      triggerSuccess(msg, 'flight ticket');
      return;
    }

    if (activeTab === 'hotels') {
      if (!htlDest.trim()) {
        setErrorMsg('Please enter your destination city or area.');
        return;
      }
      if (!htlCheckIn || !isDateOnOrAfterToday(htlCheckIn)) {
        setErrorMsg('Please choose a valid check-in date.');
        return;
      }
      if (!htlCheckOut || !isDateAfter(htlCheckOut, htlCheckIn)) {
        setErrorMsg('Check-out date must be after the check-in date.');
        return;
      }
      triggerSuccess(
        formatHotelEnquiryMessage({
          destination: htlDest.trim(),
          checkInDate: htlCheckIn,
          checkOutDate: htlCheckOut,
          adults: Number.parseInt(htlGuests, 10) || 2,
          children: 0,
          rooms: 1,
          hotelCategory: 'To be discussed',
          fullName: 'Quick Widget Enquiry',
          mobile: 'Via WhatsApp',
          email: 'Via WhatsApp',
        }),
        'hotel options'
      );
      return;
    }

    if (activeTab === 'cruises') {
      if (!crsDate || !isDateOnOrAfterToday(crsDate)) {
        setErrorMsg('Please select a preferred upcoming cruise travel date.');
        return;
      }
      triggerSuccess(
        formatCruiseEnquiryMessage({
          cruiseDestination: crsDest,
          preferredDate: crsDate,
          guests: crsGuests,
        }),
        'cruise options'
      );
    }
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-navy placeholder:text-slate-400 transition-colors focus:border-ocean focus:bg-white focus:outline-none';

  const labelBaseClass =
    'flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink/80';

  return (
    <section
      aria-label="Quick Travel Enquiry Widget"
      className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 sm:-mt-20 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-floating">
        <TravelEnquiryTabs activeTab={activeTab} onSelect={handleTabChange} />

        <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-7">
          {activeTab === 'holidays' && (
            <div
              role="tabpanel"
              id="enquiry-panel-holidays"
              aria-labelledby="enquiry-tab-holidays"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
            >
              <div>
                <label htmlFor="quick-hol-dest" className={labelBaseClass}>
                  <MapPin className="h-3.5 w-3.5 text-ocean" aria-hidden="true" />
                  <span>Destination</span>
                </label>
                <select
                  id="quick-hol-dest"
                  value={holDest}
                  onChange={(e) => setHolDest(e.target.value)}
                  className={inputBaseClass}
                >
                  <optgroup label="International Destinations">
                    {INTERNATIONAL_DESTINATIONS.filter((d) => !d.isCruise).map((d) => (
                      <option key={d.slug} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                    <option value="Genting Cruise Singapore">Genting Cruise Singapore</option>
                  </optgroup>
                  <optgroup label="Domestic (India) Destinations">
                    {DOMESTIC_DESTINATIONS.map((d) => (
                      <option key={d.slug} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </optgroup>
                  <option value="Other International Destination">Other Destination</option>
                </select>
              </div>

              <div>
                <label htmlFor="quick-hol-from" className={labelBaseClass}>
                  <span>Departure City</span>
                </label>
                <input
                  id="quick-hol-from"
                  type="text"
                  placeholder="e.g., Delhi / Mumbai"
                  value={holFrom}
                  onChange={(e) => setHolFrom(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-hol-date" className={labelBaseClass}>
                  <Calendar className="h-3.5 w-3.5 text-ocean" aria-hidden="true" />
                  <span>Travel Date</span>
                </label>
                <input
                  id="quick-hol-date"
                  type="date"
                  min={today}
                  value={holDate}
                  onChange={(e) => setHolDate(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-hol-pax" className={labelBaseClass}>
                  <Users className="h-3.5 w-3.5 text-ocean" aria-hidden="true" />
                  <span>Travellers</span>
                </label>
                <select
                  id="quick-hol-pax"
                  value={holTravellers}
                  onChange={(e) => setHolTravellers(e.target.value)}
                  className={inputBaseClass}
                >
                  <option value="1 Adult">1 Adult</option>
                  <option value="2 Adults">2 Adults</option>
                  <option value="Family (2 Adults + Children)">Family</option>
                  <option value="4 Adults">4 Adults</option>
                  <option value="Group (6+ Travellers)">Group (6+)</option>
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-sunset-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-sunset-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Plan My Holiday</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'visa' && (
            <div
              role="tabpanel"
              id="enquiry-panel-visa"
              aria-labelledby="enquiry-tab-visa"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
            >
              <div>
                <label htmlFor="quick-visa-dest" className={labelBaseClass}>
                  <span>Destination Country</span>
                </label>
                <select
                  id="quick-visa-dest"
                  value={visaDest}
                  onChange={(e) => setVisaDest(e.target.value)}
                  className={inputBaseClass}
                >
                  {VISA_SERVICES.map((v) => (
                    <option key={v.slug} value={v.title}>
                      {v.destinationName} — {v.serviceCategory}
                    </option>
                  ))}
                  <option value="Other Destination">Other Destination</option>
                </select>
              </div>

              <div>
                <label htmlFor="quick-visa-nat" className={labelBaseClass}>
                  <span>Passport Nationality</span>
                </label>
                <input
                  id="quick-visa-nat"
                  type="text"
                  placeholder="e.g., Indian"
                  value={visaNationality}
                  onChange={(e) => setVisaNationality(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-visa-date" className={labelBaseClass}>
                  <span>Intended Travel Date</span>
                </label>
                <input
                  id="quick-visa-date"
                  type="date"
                  min={today}
                  value={visaDate}
                  onChange={(e) => setVisaDate(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-ocean px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-ocean-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Get Visa Assistance</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'flights' && (
            <div
              role="tabpanel"
              id="enquiry-panel-flights"
              aria-labelledby="enquiry-tab-flights"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
            >
              <div>
                <label htmlFor="quick-flt-from" className={labelBaseClass}>
                  <span>Departure City</span>
                </label>
                <input
                  id="quick-flt-from"
                  type="text"
                  placeholder="e.g., New Delhi"
                  value={fltFrom}
                  onChange={(e) => setFltFrom(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-flt-to" className={labelBaseClass}>
                  <span>Destination City</span>
                </label>
                <input
                  id="quick-flt-to"
                  type="text"
                  placeholder="e.g., Dubai / Singapore"
                  value={fltTo}
                  onChange={(e) => setFltTo(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-flt-date" className={labelBaseClass}>
                  <span>Departure Date</span>
                </label>
                <input
                  id="quick-flt-date"
                  type="date"
                  min={today}
                  value={fltDate}
                  onChange={(e) => setFltDate(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-flt-pax" className={labelBaseClass}>
                  <span>Passengers</span>
                </label>
                <select
                  id="quick-flt-pax"
                  value={fltPax}
                  onChange={(e) => setFltPax(e.target.value)}
                  className={inputBaseClass}
                >
                  <option value="1 Passenger">1 Passenger</option>
                  <option value="2 Passengers">2 Passengers</option>
                  <option value="3 Passengers">3 Passengers</option>
                  <option value="4 Passengers">4 Passengers</option>
                  <option value="5+ Passengers">5+ Passengers</option>
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-sunset-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-sunset-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire for Flights</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'hotels' && (
            <div
              role="tabpanel"
              id="enquiry-panel-hotels"
              aria-labelledby="enquiry-tab-hotels"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
            >
              <div>
                <label htmlFor="quick-htl-dest" className={labelBaseClass}>
                  <span>Destination</span>
                </label>
                <input
                  id="quick-htl-dest"
                  type="text"
                  placeholder="e.g., Bangkok / Marina Bay"
                  value={htlDest}
                  onChange={(e) => setHtlDest(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-htl-in" className={labelBaseClass}>
                  <span>Check-in Date</span>
                </label>
                <input
                  id="quick-htl-in"
                  type="date"
                  min={today}
                  value={htlCheckIn}
                  onChange={(e) => setHtlCheckIn(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-htl-out" className={labelBaseClass}>
                  <span>Check-out Date</span>
                </label>
                <input
                  id="quick-htl-out"
                  type="date"
                  min={htlCheckIn || today}
                  value={htlCheckOut}
                  onChange={(e) => setHtlCheckOut(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-htl-guests" className={labelBaseClass}>
                  <span>Guests</span>
                </label>
                <select
                  id="quick-htl-guests"
                  value={htlGuests}
                  onChange={(e) => setHtlGuests(e.target.value)}
                  className={inputBaseClass}
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3 Guests">3 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="5+ Guests">5+ Guests</option>
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-teal-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Find Hotel Options</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'cruises' && (
            <div
              role="tabpanel"
              id="enquiry-panel-cruises"
              aria-labelledby="enquiry-tab-cruises"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
            >
              <div>
                <label htmlFor="quick-crs-dest" className={labelBaseClass}>
                  <span>Cruise Destination</span>
                </label>
                <select
                  id="quick-crs-dest"
                  value={crsDest}
                  onChange={(e) => setCrsDest(e.target.value)}
                  className={inputBaseClass}
                >
                  <option value="Genting Cruise Singapore">Genting Cruise Singapore</option>
                  <option value="Singapore Cruise Holiday Enquiry">
                    Singapore Cruise Holiday Enquiry
                  </option>
                  <option value="Cruise + Singapore Stay">Cruise + Singapore Stay</option>
                </select>
              </div>

              <div>
                <label htmlFor="quick-crs-date" className={labelBaseClass}>
                  <span>Preferred Travel Date</span>
                </label>
                <input
                  id="quick-crs-date"
                  type="date"
                  min={today}
                  value={crsDate}
                  onChange={(e) => setCrsDate(e.target.value)}
                  className={inputBaseClass}
                />
              </div>

              <div>
                <label htmlFor="quick-crs-guests" className={labelBaseClass}>
                  <span>Number of Guests</span>
                </label>
                <select
                  id="quick-crs-guests"
                  value={crsGuests}
                  onChange={(e) => setCrsGuests(e.target.value)}
                  className={inputBaseClass}
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="Family / Group (6+)">Family / Group (6+)</option>
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-navy-700"
                >
                  <MessageCircle className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  <span>Explore Cruise Options</span>
                </button>
              </div>
            </div>
          )}

          {/* Status & Enquiry Notice */}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-slate-100 pt-3">
            {errorMsg ? (
              <p role="alert" className="text-xs font-semibold text-red-600">
                {errorMsg}
              </p>
            ) : feedbackMsg ? (
              <p role="status" className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{feedbackMsg}</span>
              </p>
            ) : (
              <p className="text-xs text-muted">
                Direct WhatsApp travel enquiry desk — personalized options confirmed directly with our team.
              </p>
            )}

            <span className="text-[11px] font-semibold uppercase tracking-wider text-ocean">
              Instant WhatsApp Handoff
            </span>
          </div>
        </form>
      </div>
    </section>
  );
};
