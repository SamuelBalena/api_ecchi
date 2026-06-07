const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    difficulty: {
      type: String,
      required: true,
      trim: true
    },
    collectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection",
      required: true
    },
    coverImage: {
      type: String,
      required: true,
      trim: true
    },
    language: {
      type: String,
      required: true,
      trim: true
    },
    text: {
      type: String,
      required: true
    },
    images: [
      {
        type: String,
        trim: true
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
