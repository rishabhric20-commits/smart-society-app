import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Facility, FacilitySlot, FacilityBooking } from '../../types';
import { CalendarDays, Clock, Users, CheckCircle2, AlertTriangle, ShieldCheck, X } from 'lucide-react';

export const FacilitiesView: React.FC = () => {
  const { currentUser } = useAuth();
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [slots, setSlots] = useState<FacilitySlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [bookingMsg, setBookingMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchFacilities = async () => {
    try {
      const res = await fetch('/api/facilities');
      if (res.ok) {
        const data = await res.json();
        setFacilities(data);
        if (data.length > 0 && !selectedFacility) {
          setSelectedFacility(data[0]);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const fetchSlots = async () => {
    if (!selectedFacility) return;
    setLoadingSlots(true);
    setBookingMsg(null);
    try {
      const res = await fetch(`/api/facilities/${selectedFacility.id}/slots?date=${selectedDate}`);
      if (res.ok) {
        const data = await res.json();
        setSlots(data.slots);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, [selectedFacility, selectedDate]);

  const handleBookSlot = async (slotTime: string) => {
    if (!selectedFacility) return;
    setBookingMsg(null);

    try {
      const res = await fetch('/api/facility-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          facilityId: selectedFacility.id,
          date: selectedDate,
          timeSlot: slotTime,
          residentId: currentUser.id,
          residentName: currentUser.name,
          tower: currentUser.tower || 'Tower A',
          flatNo: currentUser.flatNo || 'A-101'
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setBookingMsg({ type: 'success', text: `Slot '${slotTime}' booked successfully for ${selectedFacility.name}!` });
        fetchSlots();
      } else {
        setBookingMsg({ type: 'error', text: data.message || 'Slot booking failed.' });
      }
    } catch (e) {
      setBookingMsg({ type: 'error', text: 'Server error booking slot.' });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">Society Amenities & Slot Booking</h2>
        <p className="text-xs text-slate-500 mt-1">
          Reserve time slots for the Badminton Court, Swimming Pool, Gym, or Party Hall. Concurrency locks prevent double-booking.
        </p>
      </div>

      {/* Facilities Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {facilities.map((fac) => {
          const isSelected = selectedFacility?.id === fac.id;
          return (
            <div
              key={fac.id}
              onClick={() => setSelectedFacility(fac)}
              className={`bg-white rounded-2xl overflow-hidden border cursor-pointer transition-all shadow-xs ${
                isSelected ? 'border-indigo-600 ring-2 ring-indigo-500/30' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="h-28 relative">
                <img src={fac.imageUrl} alt={fac.name} className="w-full h-full object-cover" />
                <span className="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                  {fac.hourlyRate > 0 ? `₹${fac.hourlyRate}/slot` : 'Free for Residents'}
                </span>
              </div>
              <div className="p-3.5 space-y-1">
                <h3 className="font-bold text-sm text-slate-900">{fac.name}</h3>
                <p className="text-[11px] text-slate-500 line-clamp-2">{fac.description}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span>Capacity: {fac.capacity} persons</span>
                  <span>{fac.openTime} - {fac.closeTime}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Facility Slot Picker Section */}
      {selectedFacility && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider block">Facility Selected</span>
              <h3 className="text-lg font-bold text-slate-900">{selectedFacility.name}</h3>
            </div>

            {/* Date Picker */}
            <div className="flex items-center space-x-2">
              <label className="text-xs font-semibold text-slate-600 shrink-0">Select Date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Feedback Message */}
          {bookingMsg && (
            <div className={`p-3 rounded-xl border text-xs font-medium flex items-center space-x-2 ${
              bookingMsg.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'
            }`}>
              {bookingMsg.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />}
              <span>{bookingMsg.text}</span>
            </div>
          )}

          {/* Slots Grid */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700">Available Time Slots ({selectedDate}):</h4>

            {loadingSlots ? (
              <p className="text-xs text-slate-500 py-4">Checking slot availability...</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {slots.map((slot) => {
                  return (
                    <div
                      key={slot.id}
                      className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-all ${
                        slot.isBooked
                          ? 'bg-slate-100 border-slate-200 opacity-80'
                          : 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'
                      }`}
                    >
                      <div>
                        <span className="font-bold block text-slate-900">{slot.startTime} - {slot.endTime}</span>
                        {slot.isBooked ? (
                          <span className="text-[10px] text-slate-500 block mt-0.5">
                            Booked by {slot.bookedByResidentName}
                          </span>
                        ) : (
                          <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">
                            Available Slot
                          </span>
                        )}
                      </div>

                      {slot.isBooked ? (
                        <span className="text-[10px] font-bold px-2 py-1 bg-slate-200 text-slate-600 rounded-md">
                          RESERVED
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleBookSlot(`${slot.startTime} - ${slot.endTime}`)}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-xs"
                        >
                          Book Slot
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
