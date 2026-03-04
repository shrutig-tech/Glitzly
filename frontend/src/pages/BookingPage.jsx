import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { salonAPI, bookingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiCalendar, HiClock, HiCurrencyRupee, HiArrowLeft, HiCheckCircle } from 'react-icons/hi';
import { format, addDays, isBefore, startOfToday } from 'date-fns';

const BookingPage = () => {
  const { salonId, serviceId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [salon, setSalon] = useState(null);
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [bookedSlots, setBookedSlots] = useState([]);
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [notes, setNotes] = useState('');
  const [booking, setBooking] = useState(false);
  const [step, setStep] = useState(1); // 1: date/time, 2: details, 3: payment
  const [bookingData, setBookingData] = useState(null);

  // Generate next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => addDays(startOfToday(), i));

  useEffect(() => {
    fetchSalonAndService();
  }, [salonId, serviceId]);

  useEffect(() => {
    if (selectedDate && salonId) {
      fetchBookedSlots();
    }
  }, [selectedDate]);

  const fetchSalonAndService = async () => {
    try {
      const { data } = await salonAPI.getById(salonId);
      setSalon(data.salon);
      const svc = data.services.find(s => s._id === serviceId);
      if (!svc) {
        toast.error('Service not found');
        navigate(`/salon/${salonId}`);
        return;
      }
      setService(svc);
    } catch (error) {
      toast.error('Error loading booking details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchBookedSlots = async () => {
    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const { data } = await bookingAPI.getBookedSlots(salonId, dateStr);
      setBookedSlots(data);
    } catch (error) {
      console.error('Error fetching booked slots:', error);
    }
  };

  const generateTimeSlots = () => {
    if (!salon) return [];
    const slots = [];
    const [openHour, openMin] = salon.openTime.split(':').map(Number);
    const [closeHour, closeMin] = salon.closeTime.split(':').map(Number);

    let currentHour = openHour;
    let currentMin = openMin;

    while (currentHour < closeHour || (currentHour === closeHour && currentMin < closeMin)) {
      const timeStr = `${String(currentHour).padStart(2, '0')}:${String(currentMin).padStart(2, '0')}`;
      slots.push(timeStr);
      currentMin += 30;
      if (currentMin >= 60) {
        currentHour += 1;
        currentMin = 0;
      }
    }
    return slots;
  };

  const isSlotBooked = (slot) => bookedSlots.includes(slot);

  const isSlotPast = (slot) => {
    if (!selectedDate) return false;
    const today = startOfToday();
    if (format(selectedDate, 'yyyy-MM-dd') !== format(today, 'yyyy-MM-dd')) return false;
    const now = new Date();
    const [h, m] = slot.split(':').map(Number);
    return h < now.getHours() || (h === now.getHours() && m <= now.getMinutes());
  };

  const isDayOpen = (date) => {
    if (!salon) return false;
    const dayName = format(date, 'EEEE');
    return salon.daysOpen?.includes(dayName);
  };

  const handleCreateBooking = async () => {
    if (!selectedDate || !selectedTime) {
      toast.error('Please select date and time');
      return;
    }
    if (!customerName || !customerPhone) {
      toast.error('Please fill in your details');
      return;
    }

    setBooking(true);
    try {
      const { data } = await bookingAPI.create({
        salonId,
        serviceId,
        date: format(selectedDate, 'yyyy-MM-dd'),
        timeSlot: selectedTime,
        customerName,
        customerPhone,
        notes,
      });
      setBookingData(data);
      setStep(3);
      toast.success('Booking created! Complete payment to confirm.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  const handlePayment = async () => {
    try {
      // Mock payment - mark as paid in localStorage
      const bookings = JSON.parse(localStorage.getItem('glitzly_bookings') || '[]');
      const index = bookings.findIndex(b => b._id === bookingData._id);
      if (index > -1) {
        bookings[index].paymentStatus = 'paid';
        bookings[index].status = 'confirmed';
        localStorage.setItem('glitzly_bookings', JSON.stringify(bookings));
      }
      toast.success('Payment successful! Booking confirmed. 🎉');
      navigate('/my-bookings');
    } catch (error) {
      toast.error('Payment failed. Please try again.');
    }
  };

  const handleSkipPayment = () => {
    toast.success('Booking created! Pay at the salon.');
    navigate('/my-bookings');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 pt-24">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <button
          onClick={() => navigate(`/salon/${salonId}`)}
          className="flex items-center text-gray-600 hover:text-brand-600 mb-6 transition-colors"
        >
          <HiArrowLeft className="w-5 h-5 mr-2" /> Back to {salon?.name}
        </button>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[
            { num: 1, label: 'Date & Time' },
            { num: 2, label: 'Your Details' },
            { num: 3, label: 'Payment' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= s.num ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > s.num ? <HiCheckCircle className="w-5 h-5" /> : s.num}
              </div>
              <span className={`ml-2 text-sm font-medium ${step >= s.num ? 'text-brand-600' : 'text-gray-400'}`}>
                {s.label}
              </span>
              {i < 2 && <div className={`w-16 h-0.5 mx-3 ${step > s.num ? 'bg-brand-600' : 'bg-gray-200'}`}></div>}
            </div>
          ))}
        </div>

        {/* Service Summary */}
        <div className="card p-4 mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">{salon?.name}</p>
            <p className="font-semibold text-gray-900">{service?.name}</p>
            <p className="text-sm text-gray-500">{service?.duration} minutes</p>
          </div>
          <p className="text-2xl font-bold text-brand-600">₹{service?.price}</p>
        </div>

        {/* Step 1: Date & Time */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            {/* Date Selection */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <HiCalendar className="w-5 h-5 mr-2 text-brand-500" /> Select Date
              </h3>
              <div className="flex overflow-x-auto space-x-3 pb-2">
                {dates.map(date => {
                  const dayOpen = isDayOpen(date);
                  const isSelected = selectedDate && format(selectedDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
                  return (
                    <button
                      key={date.toISOString()}
                      onClick={() => { if (dayOpen) { setSelectedDate(date); setSelectedTime(''); } }}
                      disabled={!dayOpen}
                      className={`flex-shrink-0 w-16 py-3 rounded-xl text-center transition-all ${
                        isSelected
                          ? 'bg-brand-600 text-white shadow-lg'
                          : dayOpen
                            ? 'bg-white border border-gray-200 hover:border-brand-300 text-gray-700'
                            : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                      }`}
                    >
                      <p className="text-xs font-medium">{format(date, 'EEE')}</p>
                      <p className="text-lg font-bold">{format(date, 'd')}</p>
                      <p className="text-xs">{format(date, 'MMM')}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Selection */}
            {selectedDate && (
              <div className="card p-6 animate-fadeIn">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <HiClock className="w-5 h-5 mr-2 text-brand-500" /> Select Time
                </h3>
                <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                  {generateTimeSlots().map(slot => {
                    const booked = isSlotBooked(slot);
                    const past = isSlotPast(slot);
                    const disabled = booked || past;
                    return (
                      <button
                        key={slot}
                        onClick={() => !disabled && setSelectedTime(slot)}
                        disabled={disabled}
                        className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                          selectedTime === slot
                            ? 'bg-brand-600 text-white shadow-md'
                            : disabled
                              ? 'bg-gray-100 text-gray-300 cursor-not-allowed line-through'
                              : 'bg-white border border-gray-200 text-gray-700 hover:border-brand-400'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <button
              onClick={() => setStep(2)}
              disabled={!selectedDate || !selectedTime}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Customer Details */}
        {step === 2 && (
          <div className="card p-6 space-y-4 animate-fadeIn">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Details</h3>

            <div className="bg-brand-50 p-3 rounded-xl text-sm text-brand-700">
              📅 {format(selectedDate, 'EEEE, d MMMM yyyy')} at {selectedTime}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes (Optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special requests..."
                rows={3}
                className="input-field resize-none"
              />
            </div>

            <div className="flex space-x-3 pt-2">
              <button onClick={() => setStep(1)} className="btn-secondary flex-1">
                Back
              </button>
              <button
                onClick={handleCreateBooking}
                disabled={booking || !customerName || !customerPhone}
                className="btn-primary flex-1 disabled:opacity-50"
              >
                {booking ? 'Creating...' : 'Confirm Booking'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="card p-6 text-center animate-fadeIn">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <HiCheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Booking Created!</h3>
            <p className="text-gray-500 mb-6">
              Complete payment to confirm your appointment
            </p>

            <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500">Salon</p>
                  <p className="font-medium">{salon?.name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Service</p>
                  <p className="font-medium">{service?.name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Date</p>
                  <p className="font-medium">{format(selectedDate, 'd MMM yyyy')}</p>
                </div>
                <div>
                  <p className="text-gray-500">Time</p>
                  <p className="font-medium">{selectedTime}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between items-center">
                <span className="font-medium text-gray-700">Total Amount</span>
                <span className="text-xl font-bold text-brand-600">₹{service?.price}</span>
              </div>
            </div>

            <div className="space-y-3">
              <button onClick={handlePayment} className="btn-primary w-full flex items-center justify-center">
                <HiCurrencyRupee className="w-5 h-5 mr-1" /> Pay ₹{service?.price} with Razorpay
              </button>
              <button onClick={handleSkipPayment} className="text-gray-500 hover:text-gray-700 text-sm underline">
                Pay at salon instead
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPage;
