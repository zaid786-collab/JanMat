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