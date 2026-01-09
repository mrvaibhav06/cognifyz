import mongoose from "mongoose";

const formSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  data: Object,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Form", formSchema);
