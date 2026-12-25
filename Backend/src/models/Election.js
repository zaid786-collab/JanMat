
import mongoose from "mongoose";

const electionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        cycleCode: {
            type: String,
            required: true,
            uppercase: true,
            trim: true
        },

        constituency: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Constituency",
            required: true
        },

        status: {
            type: String,
            enum: ["upcoming", "active", "completed"],
            default: "upcoming"
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate elections in the same constituency
// during the same election cycle.
electionSchema.index(
    { cycleCode: 1, constituency: 1 },
    { unique: true }
);

const Election = mongoose.model("Election", electionSchema);

export default Election;
