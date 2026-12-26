import Candidate from "../models/Candidate.js";

export const createCandidate = async (req, res, next) => {
    try {
        const candidate = await Candidate.create(req.body);

        res.status(201).json({
            success: true,
            message: "Candidate created successfully",
            data: candidate
        });

    } catch (error) {
        next(error);
    }
};

export const getCandidatesByElection = async (req, res, next) => {
    try {
        const { electionId } = req.params;

        const candidates = await Candidate.find({
            election: electionId
        }).populate({
            path: "election",
            select: "name cycleCode status constituency",
            populate: {
                path: "constituency",
                select: "name districtCode state"
            }
        });

        res.status(200).json({
            success: true,
            count: candidates.length,
            data: candidates
        });

    } catch (error) {
        next(error);
    }
};