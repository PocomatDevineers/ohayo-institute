import mongoose, { Schema } from 'mongoose';
const serviceSchema = new Schema({
    slug: {
        type: String,
        required: [true, 'Slug is required'],
        unique: true,
        trim: true,
        lowercase: true,
    },
    name: {
        type: String,
        required: [true, 'Service name is required'],
        trim: true,
    },
    shortBody: {
        type: String,
        required: [true, 'Short description is required'],
    },
    accent: {
        type: String,
        default: '#2da8d2',
    },
    cardHeader: {
        type: String,
        default: 'linear-gradient(135deg, #1c6582, #266a87)',
    },
    badgeBg: {
        type: String,
        default: '#e0f7fa',
    },
    badgeText: {
        type: String,
        default: '#2289ae',
    },
    heroImage: {
        type: String,
        default: '',
    },
    heroLabel: {
        type: String,
        default: '',
    },
    heroTagline: {
        type: String,
        default: '',
    },
    headline: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    included: {
        type: [String],
        default: [],
    },
    checkIcon: {
        type: String,
        default: '',
    },
    factOne: {
        label: { type: String, default: '' },
        value: { type: String, default: '' },
    },
    factTwo: {
        label: { type: String, default: '' },
        value: { type: String, default: '' },
    },
    order: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
    versionKey: false,
});
serviceSchema.index({ slug: 1 }, { unique: true });
serviceSchema.index({ order: 1 });
const Service = mongoose.models.Service || mongoose.model('Service', serviceSchema);
export default Service;
//# sourceMappingURL=service.model.js.map