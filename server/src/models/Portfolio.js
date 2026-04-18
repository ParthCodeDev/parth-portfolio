import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    type: String,
    title: String,
    url: String,
    description: String,
  },
  { _id: false },
);

const caseStudySchema = new mongoose.Schema(
  {
    slug: String,
    title: String,
    company: String,
    year: String,
    summary: String,
    impact: [String],
    stack: [String],
    media: [mediaSchema],
  },
  { _id: false },
);

const timelineItemSchema = new mongoose.Schema(
  {
    company: String,
    role: String,
    period: String,
    location: String,
    summary: String,
    highlights: [String],
  },
  { _id: false },
);

const skillGroupSchema = new mongoose.Schema(
  {
    title: String,
    items: [String],
  },
  { _id: false },
);

const customSectionSchema = new mongoose.Schema(
  {
    heading: String,
    body: String,
  },
  { _id: false },
);

const customPageSchema = new mongoose.Schema(
  {
    slug: String,
    title: String,
    summary: String,
    sections: [customSectionSchema],
  },
  { _id: false },
);

const portfolioSchema = new mongoose.Schema(
  {
    site: {
      name: String,
      role: String,
      tagline: String,
      summary: String,
      location: String,
      experienceLabel: String,
      email: String,
      phone: String,
      linkedin: String,
      resumeLabel: String,
      availability: String,
    },
    achievements: [
      {
        value: String,
        label: String,
        detail: String,
      },
    ],
    principles: [String],
    featuredCaseStudies: [caseStudySchema],
    timeline: [timelineItemSchema],
    skills: [skillGroupSchema],
    mediaGallery: [mediaSchema],
    customPages: [customPageSchema],
    contact: {
      heading: String,
      text: String,
    },
  },
  {
    timestamps: true,
  },
);

export const Portfolio = mongoose.model("Portfolio", portfolioSchema);
