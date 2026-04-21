import siteModel from "../models/siteModel.js";

const defaultSiteInfo = {
  about: {
    heading: "ABOUT US",
    intro: [
      "Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.",
      "Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.",
    ],
    missionTitle: "Our Mission",
    missionText:
      "Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.",
    featureHeading: "WHY CHOOSE US",
    features: [
      {
        title: "Quality Assurance:",
        text: "We meticulously select and vet each product to ensure it meets our stringent quality standards.",
      },
      {
        title: "Convenience:",
        text: "With our user-friendly interface and hassle-free ordering process, shopping has never been easier.",
      },
      {
        title: "Exceptional Customer Service:",
        text: "Our team of dedicated professionals is here to assist you at every step, ensuring your satisfaction is our top priority.",
      },
    ],
  },
  contact: {
    heading: "CONTACT US",
    storeTitle: "Our Store",
    address: "54709 Willms Station \nSuite 350, Washington, USA",
    phone: "(415) 555-0132",
    email: "admin@forever.com",
    careersTitle: "Careers at Forever",
    careersText: "Learn more about our teams and job openings.",
    buttonText: "Explore Jobs",
    buttonLink: "mailto:admin@forever.com",
  },
};

const getSiteDocument = async () => {
  let siteInfo = await siteModel.findOne({});
  if (!siteInfo) {
    siteInfo = await siteModel.create(defaultSiteInfo);
  }
  return siteInfo;
};

export const getSiteInfo = async (req, res) => {
  try {
    const siteInfo = await getSiteDocument();
    res.json({ success: true, siteInfo });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export const updateSiteInfo = async (req, res) => {
  try {
    const updates = req.body;
    const siteInfo = await siteModel.findOneAndUpdate({}, updates, {
      new: true,
      upsert: true,
    });
    res.json({ success: true, siteInfo });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
