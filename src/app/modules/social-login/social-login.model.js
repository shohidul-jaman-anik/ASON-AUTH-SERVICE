import mongoose from 'mongoose';

const socialUserSchema = new mongoose.Schema(
    {
        provider: { type: String, required: true },
        providerId: { type: String, required: true },
        email: { type: String, required: true },
        name: { type: String },
        avatar: { type: String },

        // Relevant fields from UserSchema
        isSubscribed: { type: Boolean, default: false },

        subscription: {
            price: { type: Number },
            plan_name: { type: String },
            duration: { type: String, enum: ['month', 'year'] },
            expiresAt: { type: Date },
            status: { type: String, enum: ['paid', 'expired'], default: 'paid' },
        },

        role: {
            type: String,
            enum: ['user', 'buyer', 'admin', 'unauthorized'],
            default: 'unauthorized',
        },

        llamaAiSessions: [
            { type: mongoose.Schema.Types.ObjectId, ref: 'Chat-History' },
        ],

        confirmationToken: { type: String },
        confirmationTokenExpires: { type: Date },
        resetPasswordOTP: { type: String },
        resetPasswordExpires: { type: Date },
        deleteAccountOTP: { type: String },
        deleteAccountExpires: { type: Date },
    },
    {
        timestamps: true,
    }
);

const SocialUser = mongoose.model('SocialUser', socialUserSchema);

export default SocialUser;
