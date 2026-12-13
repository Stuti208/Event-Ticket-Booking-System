const mongoose = require('mongoose')

const EventSchema = new mongoose.Schema({
  eventCode:      { type: String, required: true, unique: true, uppercase: true, trim: true },
  name:           { type: String, required: true, trim: true },
  venue:          { type: String, required: true, trim: true },
  category:       { type: String, required: true, trim: true, maxlength: 50 },
  date:           { type: Date, required: true },          
  ticketPrice:    { type: Number, required: true, min: 0 },
  seatsAvailable: { type: Number, required: true, min: 0, validate: Number.isInteger }
},{ timestamps: true })  

module.export= mongoose.model('Event', EventSchema)