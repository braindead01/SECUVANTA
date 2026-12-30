import { ContactInquiry } from '../models/ContactInquiry.js';
import { sendInquiryNotification } from '../utils/mailer.js';

export const createInquiry = async (req, res, next) => {
  try {
    const inquiry = await ContactInquiry.create(req.validatedBody);
    sendInquiryNotification(inquiry).catch((err) =>
      console.error('Failed to send inquiry email:', err.message)
    );
    res.status(201).json({
      success: true,
      message: 'Thank you! Your inquiry has been received.',
      data: { id: inquiry._id },
    });
  } catch (err) {
    next(err);
  }
};

export const getInquiries = async (_req, res, next) => {
  try {
    const inquiries = await ContactInquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, data: inquiries });
  } catch (err) {
    next(err);
  }
};

export const updateInquiryStatus = async (req, res, next) => {
  try {
    const inquiry = await ContactInquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.validatedBody.status },
      { new: true }
    );
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    res.json({ success: true, data: inquiry });
  } catch (err) {
    next(err);
  }
};

export const deleteInquiry = async (req, res, next) => {
  try {
    const inquiry = await ContactInquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    res.json({ success: true, message: 'Inquiry deleted' });
  } catch (err) {
    next(err);
  }
};
