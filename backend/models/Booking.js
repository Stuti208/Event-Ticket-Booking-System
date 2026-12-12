const mongoose = require('mongoose')

const BookingSchema = new mongoose.Schema({
  user:        { type: ObjectId, ref: 'User',  required: true, index: true },
  event:       { type: ObjectId, ref: 'Event', required: true },
  tickets:     { type: Number, required: true, min: 1, validate: Number.isInteger },
  pricePerTicket: { type: Number, required: true },   
  totalPrice:  { type: Number, required: true },
  bookedAt:    { type: Date, default: Date.now },
  status:      { type: String, enum: ['confirmed','cancelled'], default: 'confirmed' },
  cancelledAt: { type: Date }
})

module.export= mongoose.model('Booking', BookingSchema)
