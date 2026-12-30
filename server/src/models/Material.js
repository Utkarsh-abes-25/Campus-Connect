import mongoose from 'mongoose'

const materialSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  subject: { type: String, required: true, trim: true, maxlength: 80 },
  type: { type: String, default: 'PDF', trim: true },
  size: { type: String, default: 'Link', trim: true },
  url: { type: String, default: '' },
  uploadedBy: { type: String, required: true, trim: true },
  date: { type: Date, default: Date.now },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true })

export default mongoose.model('Material', materialSchema)