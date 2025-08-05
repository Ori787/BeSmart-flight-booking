import mongoose, { Document, Schema } from "mongoose";
import { IUser } from "../types";

export interface IUserDocument
  extends Omit<IUser, "_id" | "id" | "toPublicJSON">,
    Document {
  toPublicJSON(): any;
  isAdminUser(): boolean;
  isBusinessUser(): boolean;
}

const userSchema = new Schema<IUserDocument>(
  {
    first: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      minlength: [2, "First name must be at least 2 characters long"],
      maxlength: [50, "First name cannot exceed 50 characters"],
    },
    middle: {
      type: String,
      trim: true,
      maxlength: [50, "Middle name cannot exceed 50 characters"],
    },
    last: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
      minlength: [2, "Last name must be at least 2 characters long"],
      maxlength: [50, "Last name cannot exceed 50 characters"],
    },
    PhoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^[\+]?[1-9][\d]{0,15}$/, "Please enter a valid phone number"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
      index: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
    },
    country: {
      type: String,
      required: false,
      trim: true,
      maxlength: [100, "Country name cannot exceed 100 characters"],
      default: "",
    },
    zip: {
      type: String,
      required: false,
      trim: true,
      maxlength: [20, "ZIP code cannot exceed 20 characters"],
      default: "",
    },
    city: {
      type: String,
      required: false,
      trim: true,
      maxlength: [100, "City name cannot exceed 100 characters"],
      default: "",
    },
    street: {
      type: String,
      required: false,
      trim: true,
      maxlength: [200, "Street name cannot exceed 200 characters"],
      default: "",
    },
    houseNumber: {
      type: String,
      required: false,
      trim: true,
      maxlength: [20, "House number cannot exceed 20 characters"],
      default: "",
    },
    isBusiness: {
      type: Boolean,
      default: false,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        delete ret.password;
        return ret;
      },
    },
    toObject: {
      transform: function (doc, ret) {
        delete ret.password;
        return ret;
      },
    },
  }
);

// Indexes for better query performance
userSchema.index({ email: 1 });
userSchema.index({ isAdmin: 1 });
userSchema.index({ isBusiness: 1 });
userSchema.index({ createdAt: -1 });

// Virtual for full name
userSchema.virtual("fullName").get(function () {
  if (this.middle) {
    return `${this.first} ${this.middle} ${this.last}`;
  }
  return `${this.first} ${this.last}`;
});

// Virtual for address
userSchema.virtual("fullAddress").get(function () {
  return `${this.street} ${this.houseNumber}, ${this.city}, ${this.zip}, ${this.country}`;
});

// Pre-save middleware
userSchema.pre("save", function (next) {
  // Ensure email is lowercase
  if (this.isModified("email")) {
    this.email = this.email.toLowerCase();
  }

  next();
});

// Static methods
userSchema.statics.findByEmail = function (email: string) {
  return this.findOne({ email: email.toLowerCase() });
};

userSchema.statics.findAdmins = function () {
  return this.find({ isAdmin: true });
};

userSchema.statics.findBusinessUsers = function () {
  return this.find({ isBusiness: true });
};

// Instance methods
userSchema.methods.toPublicJSON = function () {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.__v;
  return userObject;
};

userSchema.methods.isAdminUser = function () {
  return this.isAdmin === true;
};

userSchema.methods.isBusinessUser = function () {
  return this.isBusiness === true;
};

// Export the model
export const UserModel = mongoose.model<IUserDocument>("User", userSchema);
