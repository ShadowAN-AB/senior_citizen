import { Schema, model, models, Types } from "mongoose"

export interface CommunityMessageDocument {
  userId: Types.ObjectId
  text: string
  createdAt: Date
  updatedAt: Date
}

const communityMessageSchema = new Schema<CommunityMessageDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "AppUser", required: true, index: true },
    text: { type: String, required: true, trim: true, maxlength: 500 },
  },
  {
    timestamps: true,
  },
)

communityMessageSchema.index({ createdAt: -1 })

export const CommunityMessage =
  models.CommunityMessage || model<CommunityMessageDocument>("CommunityMessage", communityMessageSchema, "community_messages")
