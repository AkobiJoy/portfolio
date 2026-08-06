"use client";
import React, { useState } from "react";
import { SocialIcon } from "react-social-icons";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setStatus("Message sent successfully ✅");
      setFormData({ name: "", email: "", message: "" });
    } else {
      setStatus("Failed to send message ❌");
    }
  };

  const socials = [
    {
      name: "Whatsapp",
      url: "https://api.whatsapp.com/send/?phone=2349020068522&text&type=phone_number&app_absent=0",
      color: "text-blue-700",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/akobi-joy-0b65b923a/",
      color: "text-blue-600",
    },

    {
      name: "Instagram",
      url: "https://www.instagram.com/dev_joyakobi/?hl=en",
      color: "text-pink-600",
    },
    {
      name: "Tiktok",
      url: "https://www.tiktok.com/@joy.eugene6",
      color: "text-blue-400",
    },

    {
      name: "Facebook",
      url: "https://www.facebook.com/itsmhiz.jae/",
      color: "text-blue-700",
    },
  ];

  return (
    <section
      className="py-[8rem] text-gray-900 pt-20 px-6 md:px-20"
      id="contact"
    >
      <h1 className=" buttom-20 uppercase tracking-[20px] text-gray-500 text-4xl text-center mb-16 font-bold">
        CONTACT ME
      </h1>

      <div className="text-center pb-16">
        {/* <p className="uppercase tracking-[0.35em] text-[#53FFAA] text-sm font-semibold">
    Contact
  </p> */}

        <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
          Let's Build Something Great Together
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-gray-600 dark:text-gray-400 leading-relaxed">
          Have a project, freelance opportunity, or frontend role? I'd love to
          hear from you. Feel free to reach out and let's discuss how we can
          work together.
        </p>
      </div>

      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden grid md:grid-cols-2">
        {/* Form Section */}
        <div className="bg-gray-50 p-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Let's Talk</h2>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Fill out the form below and I'll get back to you as soon as
            possible.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium block mb-1">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full p-3 rounded-lg border dark:bg-white  border-gray-300 focus:outline-none "
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="w-full p-3 rounded-lg border dark:bg-white  border-gray-300 focus:outline-none "
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">
                Your Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                className="w-full p-3 h-36 rounded-lg border dark:bg-white  border-gray-300 focus:outline-none "
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 rounded-lg transition duration-300 outline-none"
            >
              Send Message →
            </button>
            <p className="text-sm text-center mt-2">{status}</p>
          </form>
        </div>

        {/* Contact Info Section */}
        <div className="bg-white dark:bg-neutral-900 text-white p-10 flex flex-col justify-between">
          {/* <div className="mb-8 rounded-xl bg-[#53FFAA]/10 border border-[#53FFAA]/20 p-5">
    <div className="flex items-center gap-2">
      <span className="w-3 h-3 rounded-full bg-[#53FFAA] animate-pulse"></span>

      <h3 className="text-lg font-bold text-[#53FFAA]">
        Open to Opportunities
      </h3>
    </div>

    <p className="mt-3 text-gray-700 dark:text-gray-300 leading-relaxed">
      Open to Frontend Developer roles, freelance projects, and collaborations.
      If you're building something exciting, I'd love to hear from you.
    </p>
  </div> */}

          <div className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Available for Opportunities
            </span>

            <p className="text-sm text-gray-500 mt-4">
              Usually responds within 24 hours.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2 text-black dark:text-white">
              Get In Touch
            </h3>

            <p className="text-black dark:text-white my-3">
              📞 +234 905 655 6827
            </p>

            {/* <a
              href="https://wa.me/2349020068522"
              className="inline-flex text-[#53FFAA] hover:underline my-2"
            >
              Chat on WhatsApp →
            </a> */}
          </div>

          <div className="space-y-4">
            {socials.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                // className="flex items-center gap-2 hover:underline"
                className="
group
flex
items-center
gap-4
rounded-xl
border
border-gray-200
dark:border-neutral-700
p-3
hover:border-[#53FFAA]
hover:bg-[#53FFAA]/5
transition-all
duration-300
"
              >
                <SocialIcon
                  url={social.url}
                  fgColor="gray"
                  bgColor="transparent"
                  style={{ width: 40, height: 40 }}
                />
                {/* <span className={`text-sm ${social.color}`}>{social.name}</span> */}
                <span
                  className="
text-gray-700
dark:text-gray-300
font-medium
group-hover:text-[#53FFAA]
transition-colors
"
                >
                  {social.name}
                </span>
              </a>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="text-xl font-bold mb-3 text-black dark:text-white">
              Email
            </h3>

            <a
              href="mailto:joyeugene3@gmail.com"
              className="text-[#53FFAA] hover:underline"
            >
              joyeugene3@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
