import mongoose  from "mongoose";

const constituencySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        districtCode: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true,
        },
        state: {
            type: String,
            required: true,
            trim: true,
        },

        isActive:{
            type: Boolean,
            default: true,
        }
    },
    {
        timestamps: true
    }
);

const Constituency = mongoose.model(
    "Constituency",
    constituencySchema
);

export default Constituency;