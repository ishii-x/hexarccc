import mongoose from "mongoose";
import EncryptionUtils from "../utils/encryption.js";

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    set: (value) => EncryptionUtils.encrypt(value),
    get: (value) => EncryptionUtils.decrypt(value)
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    set: (value) => EncryptionUtils.encrypt(value),
    get: (value) => EncryptionUtils.decrypt(value)
  },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  confirmationcode: { 
    type: String,
    set: (value) => value ? EncryptionUtils.encrypt(value.toString()) : value,
    get: (value) => value ? EncryptionUtils.decrypt(value) : value
  }
});

// Apply getters to all queries
userSchema.set('toObject', { getters: true });
userSchema.set('toJSON', { getters: true });

export default mongoose.model("User", userSchema);