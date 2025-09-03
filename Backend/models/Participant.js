import mongoose from "mongoose";

const participantSchema = new mongoose.Schema(
  {
    kittyName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    currency: {
      type: String,
      default: "INR",
    },
    participants: {
      type: [String],  
      required: true,
    },
  },
  { timestamps: true }
);

const Participant = mongoose.model("Participant", participantSchema);

export default Participant;
