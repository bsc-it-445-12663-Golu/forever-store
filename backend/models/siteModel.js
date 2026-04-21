import mongoose from "mongoose";

const siteSchema = new mongoose.Schema(
  {
    about: {
      heading: { type: String, default: "ABOUT US" },
      intro: { type: [String], default: [] },
      missionTitle: { type: String, default: "Our Mission" },
      missionText: { type: String, default: "" },
      featureHeading: { type: String, default: "WHY CHOOSE US" },
      features: [
        {
          title: String,
          text: String,
        },
      ],
    },
    contact: {
      heading: { type: String, default: "CONTACT US" },
      storeTitle: { type: String, default: "Our Store" },
      address: { type: String, default: "" },
      phone: { type: String, default: "" },
      email: { type: String, default: "" },
      careersTitle: { type: String, default: "Careers at Forever" },
      careersText: { type: String, default: "" },
      buttonText: { type: String, default: "Explore Jobs" },
      buttonLink: { type: String, default: "mailto:admin@forever.com" },
    },
  },
  { minimize: false }
);

const siteModel = mongoose.models.site || mongoose.model("site", siteSchema);

export default siteModel;
