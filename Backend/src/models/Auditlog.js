import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
    {
        actor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        action: {
            type: String,
            required: true,
            trim: true
        },

        targetType: {
            type: String,
            trim: true
        },

        targetId: {
            type: mongoose.Schema.Types.ObjectId,
            default: null
        },

        details: {
            type: String,
            trim: true
        },

        ipAddress: {
            type: String
        }
    },
    {
        timestamps: true
    }
);

const AuditLog = mongoose.model("AuditLog", auditLogSchema);

export default AuditLog;