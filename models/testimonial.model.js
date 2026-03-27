import mongoose from "mongoose";

const testimonialSchema = mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: { type: String, required: true },
    role: { type: String, required: true },
    comment: { type: String, required: true },
    rating: { type: Number, required: true, default: 5 },
  },
  {
    timestamps: true,
  },
);

const Testimonial = mongoose.model("Testimonial", testimonialSchema);
export default Testimonial;
