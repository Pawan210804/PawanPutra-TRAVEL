
'use server';

import { z } from 'zod';

/**
 * @fileOverview Server action to handle cab booking inquiries.
 * This is where you would integrate an email service like Resend, SendGrid, or Mailgun.
 */

const BookingInquirySchema = z.object({
  tripDetails: z.object({
    type: z.string().max(50),
    pickup: z.string().max(200),
    drop: z.string().max(200),
    date: z.string().max(50),
    time: z.string().max(20),
    vehicle: z.string().max(100),
    estimatedFare: z.number().nonnegative(),
  }),
  customerDetails: z.object({
    name: z.string().max(100),
    phone: z.string().max(20),
    email: z.string().email().max(150),
  }),
});

export async function submitBookingInquiry(formData: {
  tripDetails: {
    type: string;
    pickup: string;
    drop: string;
    date: string;
    time: string;
    vehicle: string;
    estimatedFare: number;
  };
  customerDetails: {
    name: string;
    phone: string;
    email: string;
  };
}) {
  // Validate input to prevent malicious payloads
  const validatedData = BookingInquirySchema.safeParse(formData);
  if (!validatedData.success) {
    return { success: false, message: 'Invalid input data' };
  }

  // LOGGING FOR DEBUGGING - Masking PII to prevent sensitive data exposure in logs
  console.log('--- NEW BOOKING INQUIRY ---');
  console.log('Customer:', {
    name: '[REDACTED]',
    phone: '[REDACTED]',
    email: '[REDACTED]',
  });

  // Redacting location PII
  const sanitizedTripDetails = {
    ...validatedData.data.tripDetails,
    pickup: '[REDACTED]',
    drop: '[REDACTED]',
  };

  console.log('Trip:', sanitizedTripDetails);
  console.log('---------------------------');

  /**
   * INTEGRATION TIP:
   * To actually send an email, you can use the 'resend' package.
   * 1. Install it: npm install resend
   * 2. Use the following code:
   * 
   * import { Resend } from 'resend';
   * const resend = new Resend(process.env.RESEND_API_KEY);
   * 
   * await resend.emails.send({
   *   from: 'Booking System <onboarding@resend.dev>',
   *   to: 'pawanrai210804@gmail.com', // Updated recipient email
   *   subject: `New Booking Request from ${formData.customerDetails.name}`,
   *   html: `
   *     <h1>New Booking Inquiry</h1>
   *     <h3>Customer Details</h3>
   *     <p><strong>Name:</strong> ${formData.customerDetails.name}</p>
   *     <p><strong>Phone:</strong> ${formData.customerDetails.phone}</p>
   *     <p><strong>Email:</strong> ${formData.customerDetails.email}</p>
   *     <hr />
   *     <h3>Trip Details</h3>
   *     <p><strong>Trip Type:</strong> ${formData.tripDetails.type}</p>
   *     <p><strong>Pickup:</strong> ${formData.tripDetails.pickup}</p>
   *     <p><strong>Destination:</strong> ${formData.tripDetails.drop}</p>
   *     <p><strong>Date:</strong> ${formData.tripDetails.date}</p>
   *     <p><strong>Time:</strong> ${formData.tripDetails.time}</p>
   *     <p><strong>Vehicle:</strong> ${formData.tripDetails.vehicle}</p>
   *     <p><strong>Estimated Fare:</strong> ₹${formData.tripDetails.estimatedFare}</p>
   *   `
   * });
   */

  // For this prototype, we return success to simulate the process
  return { success: true, message: 'Inquiry submitted successfully' };
}
