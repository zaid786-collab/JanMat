import Election from "../models/Election.js";

export const createElection = async (req, res, next) => {
    try {
        const election = await Election.create(req.body);

        res.status(201).json({
            success: true,
            message: "Election created successfully",
            data: election
        });

    } catch (error) {
        next(error);
    }
};

export const getAllElections = async (req, res, next) => {
    try {
        const elections = await Election.find()
            .populate("constituency", "name districtCode state");

        res.status(200).json({
            success: true,
            count: elections.length,
            data: elections
        });

    } catch (error) {
        next(error);
    }
};

export const getElectionById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const election = await Election.findById(id)
            .populate("constituency", "name districtCode state");

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "Election not found"
            });
        }

        res.status(200).json({
            success: true,
            data: election
        });

    } catch (error) {
        next(error);
    }
};

export const updateElectionStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const election = await Election.findByIdAndUpdate(
            id,
            { status },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "Election not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Election status updated successfully",
            data: election
        });

    } catch (error) {
        next(error);
    }
};

export const getElectionsByConstituency = async (req, res, next) => {
    try {
        const { constituencyId } = req.params;

        const elections = await Election.find({
            constituency: constituencyId
        }).populate("constituency", "name districtCode state");

        res.status(200).json({
            success: true,
            count: elections.length,
            data: elections
        });

    } catch (error) {
        next(error);
    }
};