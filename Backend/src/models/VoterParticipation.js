import mongoose from "mongoose";

const voterParticipationSchema = new mongoose.Schema({
    voter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    election: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Election",
            required: true
        },

        votedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

voterParticipationSchema.index(
    { voter: 1, election: 1 },
    { unique: true }
);

const VoterParticipation = mongoose.model(
    "VoterParticipation",
    voterParticipationSchema
);

export default VoterParticipation;