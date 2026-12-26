import User from "../models/User.js";
import Election from "../models/Election.js";
import Candidate from "../models/Candidate.js";
import VoterParticipation from "../models/VoterParticipation.js";
import Ballot from "../models/Ballot.js";

export const createTestVoter = async (req, res, next) => {
    try {
        const voter = await User.create({
            ...req.body,
            role: "voter"
        });

        res.status(201).json({
            success: true,
            message: "Test voter created successfully",
            data: {
                id: voter._id,
                name: voter.name,
                voterId: voter.voterId,
                constituency: voter.constituency
            }
        });

    } catch (error) {
        next(error);
    }
};