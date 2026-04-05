import { Schema, model, models } from "mongoose"

export interface AppUserDocument {
  username: string
  passwordHash: string
  createdAt: Date
  updatedAt: Date
}

const appUserSchema = new Schema<AppUserDocument>(
  {
    username: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
  },
  {
    timestamps: true,
  },
)

export const AppUser = models.AppUser || model<AppUserDocument>("AppUser", appUserSchema, "login_info")
