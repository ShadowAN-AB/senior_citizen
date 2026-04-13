import { Schema, model, models, Types } from "mongoose"

export interface GrievanceDocument {
  userId: Types.ObjectId
  rating: number
  feedback: string
  createdAt: Date
  updatedAt: Date
}

const grievanceSchema = new Schema<GrievanceDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "AppUser", required: true, index: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    feedback: { type: String, required: true, trim: true, maxlength: 1000 },
  },
  {
    timestamps: true,
  },
)

grievanceSchema.index({ userId: 1, createdAt: -1 })

export const Grievance = models.Grievance || model<GrievanceDocument>("Grievance", grievanceSchema)