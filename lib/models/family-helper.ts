import { Schema, model, models, Types } from "mongoose"

export interface FamilyHelperDocument {
  userId: Types.ObjectId
  helperName: string
  helperPhone: string
  helperPasswordHash: string
  passwordMasked: string
  createdAt: Date
  updatedAt: Date
}

const familyHelperSchema = new Schema<FamilyHelperDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "AppUser", required: true, index: true },
    helperName: { type: String, required: true, trim: true },
    helperPhone: { type: String, required: true, trim: true },
    helperPasswordHash: { type: String, required: true },
    passwordMasked: { type: String, required: true },
  },
  {
    timestamps: true,
  },
)

export const FamilyHelper = models.FamilyHelper || model<FamilyHelperDocument>("FamilyHelper", familyHelperSchema)
