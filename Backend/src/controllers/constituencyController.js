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

export const updateConstituency = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, districtCode, state } = req.body;

        const constituency = await Constituency.findByIdAndUpdate(
            id,
            {
                name,
                districtCode,
                state
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!constituency) {
            return res.status(404).json({
                success: false,
                message: "Constituency not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Constituency updated successfully",
            data: constituency
        });

    } catch (error) {
        next(error);
    }
};

export const updateConstituencyStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { isActive } = req.body;

        if (typeof isActive !== "boolean") {
    return res.status(400).json({
        success: false,
        message: "isActive must be a boolean value"
    });
}

        const constituency = await Constituency.findByIdAndUpdate(
            id,
            { isActive },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!constituency) {
            return res.status(404).json({
                success: false,
                message: "Constituency not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Constituency status updated successfully",
            data: constituency
        });

    } catch (error) {
        next(error);
    }
};