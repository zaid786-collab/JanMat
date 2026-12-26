import Constituency from "../models/Constituency.js";

export const createConstituency = async (req, res, next) => {
    try {
        const { name, districtCode, state } = req.body;

        const constituency = await Constituency.create({
            name,
            districtCode,
            state
        });

        res.status(201).json({
            success: true,
            message: "Constituency created successfully",
            data: constituency
        });

    } catch (error) {
        next(error);
    }
};

export const getAllConstituencies = async (req,res,next) => {
    try {
        const constituencies = await Constituency.find();

        res.status(200).json({
            success: true,
            count: constituencies.length,
            data:constituencies
        });
    } catch (error) {
        next(error);
    }
};

export const getConstituencyById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const constituency = await Constituency.findById(id);

        if (!constituency) {
            return res.status(404).json({
                success: false,
                message: "Constituency not found"
            });
        }

        res.status(200).json({
            success: true,
            data: constituency
        });

    } catch (error) {
        next(error);
    }
};