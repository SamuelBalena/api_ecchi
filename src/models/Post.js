const mongoose = require("mongoose");

const localizedStringSchema = new mongoose.Schema(
  {
    pt: {
      type: String,
      trim: true,
      default: ""
    },
    en: {
      type: String,
      trim: true,
      default: ""
    },
    jp: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { _id: false }
);

const editorContentSchema = new mongoose.Schema(
  {
    pt: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    },
    en: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    },
    jp: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    }
  },
  { _id: false }
);

const postSchema = new mongoose.Schema(
  {
    title: {
      type: localizedStringSchema,
      default: () => ({})
    },
    content: {
      type: editorContentSchema,
      default: () => ({})
    },
    difficulty: {
      type: String,
      required: true,
      trim: true
    },
    collectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Collection",
      default: null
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
