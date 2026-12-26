import Ballot from "../models/Ballot.js";
import Election from "../models/Election.js";

export const getElectionResults = async (req, res, next) => {
    try {
        const { electionId } = req.params;

        const election = await Election.findById(electionId);

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "Election not found"
            });
        }

        const results = await Ballot.aggregate([
            {
                $match: {
                    election: election._id
                }
            },
            {
                $group: {
                    _id: "$candidate",
                    totalVotes: { $sum: 1 }
                }
            },
            {
                $sort: {
                    totalVotes: -1
                }
            },
            {
                $lookup: {
                    from: "candidates",
                    localField: "_id",
                    foreignField: "_id",
                    as: "candidate"
                }
            },
            {
                $unwind: "$candidate"
            },
            {
                $project: {
                    _id: 0,
                    candidateId: "$candidate._id",
                    candidateName: "$candidate.name",
                    party: "$candidate.party",
                    totalVotes: 1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            election: election.name,
            totalVotes: results.reduce(
                (sum, item) => sum + item.totalVotes, 0
            ),
            results
        });

    } catch (error) {
        next(error);
    }
};