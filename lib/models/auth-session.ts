import { Schema, model, models, Types } from "mongoose"

export interface AuthSessionDocument {
  userId: Types.ObjectId
  tokenHash: string
  expiresAt: Date
  createdAt: Date
  updatedAt: Date
}

const authSessionSchema = new Schema<AuthSessionDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "AppUser", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true, index: true },
    expiresAt: { type: Date, required: true, index: true },
  },
  {
    timestamps: true,
  },
)

authSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export const AuthSession = models.AuthSession || model<AuthSessionDocument>("AuthSession", authSessionSchema)
