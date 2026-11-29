import mongoose, { Schema } from 'mongoose';
const testimonialSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Student name is required'],
        trim: true,
    },
    avatar: {
        type: String,
        default: '',
    },
    quote: {
        type: String,
        required: [true, 'Quote text is required'],
    },
    rating: {
        type: Number,
        default: 5,
        min: 1,
        max: 5,
    },
    order: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
    versionKey: false,
});
testimonialSchema.index({ order: 1 });
const Testimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema);
export default Testimonial;
//# sourceMappingURL=testimonial.model.js.map