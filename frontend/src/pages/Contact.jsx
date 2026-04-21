import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";
import { ShopContext } from "../contexts/ShopContext";

const Contact = () => {
  const { backendUrl } = useContext(ShopContext);
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const apiUrl = backendUrl ? backendUrl + "/api/site" : "/api/site";
        const response = await axios.get(apiUrl);
        if (response.data.success) {
          setContactInfo(response.data.siteInfo.contact);
        } else {
          setError(response.data.message || "Unable to load contact information.");
        }
      } catch (err) {
        setError(err.message || "Unable to load contact information.");
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, [backendUrl]);

  if (loading) {
    return <div className="py-20 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="py-20 text-center text-red-600">{error}</div>;
  }

  if (!contactInfo) {
    return null;
  }

  const [firstWord, ...restWords] = contactInfo.heading.split(" ");

  return (
    <div>
      <div className="text-center text-2xl pt-10 border-t">
        <Title text1={firstWord} text2={restWords.join(" ")} />
      </div>
      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
        <img
          className="w-full md:max-w-[480px]"
          src={assets.contact_img}
          alt="contact_img"
        />
        <div className="flex flex-col justify-center items-start gap-6">
          <div className="flex flex-col justify-center items-start gap-6">
            <p className="font-semibold text-xl text-gray-600">{contactInfo.storeTitle}</p>
            <p className=" text-gray-500 whitespace-pre-line">{contactInfo.address}</p>
            <p className=" text-gray-500">
              Tel: {contactInfo.phone} <br /> Email: {contactInfo.email}
            </p>
            <p className="font-semibold text-xl text-gray-600">{contactInfo.careersTitle}</p>
            <p className=" text-gray-500">{contactInfo.careersText}</p>
            <button
              type="button"
              onClick={() => {
                if (contactInfo.buttonLink) {
                  window.location.href = contactInfo.buttonLink;
                }
              }}
              className="border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500"
            >
              {contactInfo.buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
