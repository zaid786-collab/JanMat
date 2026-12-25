import mongoose from "mongoose";

const constituencyResultSchema = new mongoose.Schema(
    {
        election: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Election",
            required: true,
            unique: true
        },

        constituency: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Constituency",
            required: true
        },

        winningCandidate: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Candidate",
            required: true
        },

        winningParty: {
            type: String,
            required: true,
            trim: true
        },

        totalVotes: {
            type: Number,
            required: true,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

const ConstituencyResult = mongoose.model(
    "ConstituencyResult",
    constituencyResultSchema
);

export default ConstituencyResult;