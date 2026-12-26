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

export const castVote = async (req, res, next) => {
    const session = await User.startSession();

    try {
        const { voterId, electionId, candidateId } = req.body;

        const voter = await User.findOne({ voterId });

        if (!voter) {
            return res.status(404).json({
                success: false,
                message: "Voter not found"
            });
        }

        const election = await Election.findById(electionId);

        if (!election || election.status !== "active") {
            return res.status(400).json({
                success: false,
                message: "Election is not active"
            });
        }

        if (voter.constituency.toString() !== election.constituency.toString()) {
            return res.status(403).json({
                success: false,
                message: "Voter does not belong to this constituency"
            });
        }

        const candidate = await Candidate.findOne({
            _id: candidateId,
            election: electionId,
            isActive: true
        });

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: "Candidate not found in this election"
            });
        }

        const alreadyVoted = await VoterParticipation.findOne({
            voter: voter._id,
            election: electionId
        });

        if (alreadyVoted) {
            return res.status(400).json({
                success: false,
                message: "You have already voted in this election"
            });
        }

        await session.withTransaction(async () => {
            await VoterParticipation.create([{
                voter: voter._id,
                election: electionId
            }], { session });

            await Ballot.create([{
                election: electionId,
                candidate: candidateId
            }], { session });
        });

        res.status(201).json({
            success: true,
            message: "Vote cast successfully"
        });

    } catch (error) {
        next(error);
    } finally {
        await session.endSession();
    }
};