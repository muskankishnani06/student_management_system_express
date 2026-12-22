import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },

  lastname: {
    type: String,
    require: true,
    trim: true,
  },

  email: {
    type: String,
    require: true,
    unique: true,
  },

  grid: {
    type: Number,
    unique: true,
  },
  course: {
    type: String,
    require: true,
    enum: ["B.C.A", "Bsc.it", "B.A", "B.B.A", "B.com"],
  },

  isActive: {
    type: String,
    enum: ["active", "suspand", "hold", "terminate"],
    default: "active",
  },

  phoneNumber: {
    type: String,
    require: true,
    unique: true,
  },

  isVerified: {
    type: Boolean,
    default: false,
  },
});

const studentModel = mongoose.model("student schema", studentSchema);

export default studentModel;
