import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";
import NewsLetter from "../components/NewsLetter";
import { ShopContext } from "../contexts/ShopContext";

const About = () => {
  const { backendUrl } = useContext(ShopContext);
  const [aboutInfo, setAboutInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const apiUrl = backendUrl ? backendUrl + "/api/site" : "/api/site";
        const response = await axios.get(apiUrl);
        if (response.data.success) {
          setAboutInfo(response.data.siteInfo.about);
        } else {
          setError(response.data.message || "Unable to load about information.");
        }
      } catch (err) {
        setError(err.message || "Unable to load about information.");
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, [backendUrl]);

  if (loading) {
    return <div className="py-20 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="py-20 text-center text-red-600">{error}</div>;
  }

  if (!aboutInfo) {
    return null;
  }

  const [firstWord, ...restWords] = aboutInfo.heading.split(" ");

  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={firstWord} text2={restWords.join(" ")} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt="about_img"
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          {aboutInfo.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <b className="text-gray-800">{aboutInfo.missionTitle}</b>
          <p>{aboutInfo.missionText}</p>
        </div>
      </div>
      <div className=" text-xl py-4">
        <Title text1={aboutInfo.featureHeading.split(" ")[0]} text2={aboutInfo.featureHeading.split(" ").slice(1).join(" ")} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        {aboutInfo.features.map((feature, index) => (
          <div key={index} className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>{feature.title}</b>
            <p className=" text-gray-600">{feature.text}</p>
          </div>
        ))}
      </div>
      <NewsLetter />
    </div>
  );
};

export default About;
