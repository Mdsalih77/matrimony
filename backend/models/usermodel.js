import mongoose from "mongoose";

const siblingSchema = new mongoose.Schema({
  role: { type: String, enum: ["elder", "younger"], required: true },
  occupation: { type: String },
  married: { type: String, enum: ["married", "unmarried"], required: true },
});

const childSchema = new mongoose.Schema({
  name: { type: String },
  age: { type: Number },
  gender: { type: String, enum: ["male", "female", "other", ""] },
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    number: { type: String, required: true },
    dob: { type: Date, required: true },
    age: { type: Number }, 
    password: { type: String, required: true },
    occupation: { type: String },
    workinglocation: { type: String },
    salary: { type: String },
    education: { type: String },
    fathername: { type: String },
    mothername: { type: String },
    fatheroccupation: { type: String },
    motheroccupation: { type: String },
    place: { type: String },
    district: { type: String },
    address1: { type: String },
    address2: { type: String },
    brothers: [siblingSchema],
    sisters: [siblingSchema],
    religion: { type: String, enum: ["muslim", "hindu", "christian"] },
    interest: { type: String, enum: ["yes", "no", ""] }, 
    laknam: { type: String }, 
    natchathiram: { type: String },
    astrologyFile: { type: String }, 
    community: { type: String, enum: ["mbc", "bc", "sc"] },
    caste: { type: String },
    subcaste: { type: String },
    marriageType: {
      type: String,
      enum: ["first", "second"],
      default: "first",
    },
    secondMarriageStatus: { type: String, enum: ["divorced", "widow", ""] },
    hasChildren: { type: String, enum: ["yes", "no", ""] },
    children: [childSchema],
    profilePhoto: { type: String }, 
    showProfilePhoto: { type: Boolean, default: false },
    approved: { type: Boolean, default: false },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema, "users");
export default User;
