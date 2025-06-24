import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ['vendor', 'organizer', 'college', 'participant'],
      default: 'participant',
      required: true,
    },
    username: { type: String, unique: true, required: true },
    status: {
      type: String,
      enum: ['not_requested', 'pending', 'approved', 'rejected', 'checking'],
      default: 'not_requested',
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
