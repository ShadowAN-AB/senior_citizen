import { Schema, model, models, type Types } from "mongoose"

export interface WellnessProgressDocument {
  userId: Types.ObjectId
  weekStartDate: Date
  completedDayIndices: number[]
  createdAt: Date
  updatedAt: Date
}

const wellnessProgressSchema = new Schema<WellnessProgressDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "AppUser",
      required: true,
      index: true,
    },
    weekStartDate: {
      type: Date,
      required: true,
      index: true,
    },
    completedDayIndices: {
      type: [Number],
      default: [],
    },
  },
  {
    timestamps: true,
  },
)

wellnessProgressSchema.index({ userId: 1, weekStartDate: 1 }, { unique: true })

export const WellnessProgress =
  models.WellnessProgress || model<WellnessProgressDocument>("WellnessProgress", wellnessProgressSchema, "wellness_progress")
