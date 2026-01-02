import React from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Contact = () => {
  const { currency } = useAppContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Contact Us</h1>
        <div className="w-20 h-1 bg-primary mx-auto"></div>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Have questions or feedback? We'd love to hear from you!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Send us a message</h2>
          <form className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Your message here..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-2 px-6 rounded-md hover:bg-primary-dull transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <img
                  src={assets.location_icon}
                  alt="Location"
                  className="w-5 mt-1"
                />
                <div>
                  <h3 className="font-medium text-gray-800">Our Address</h3>
                  <p className="text-gray-600">
                    123 Green Street, Eco City, EC 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <img src={assets.mail_icon} alt="Email" className="w-5 mt-1" />
                <div>
                  <h3 className="font-medium text-gray-800">Email Us</h3>
                  <p className="text-gray-600">support@greencart.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <img src={assets.phone_icon} alt="Phone" className="w-5 mt-1" />
                <div>
                  <h3 className="font-medium text-gray-800">Call Us</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Business Hours</h2>
            <div className="space-y-2 text-gray-600">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span>9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="#"
              className="p-2 bg-gray-100 rounded-full hover:bg-primary/10 transition"
            >
              <img src={assets.facebook_icon} alt="Facebook" className="w-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-100 rounded-full hover:bg-primary/10 transition"
            >
              <img src={assets.twitter_icon} alt="Twitter" className="w-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-100 rounded-full hover:bg-primary/10 transition"
            >
              <img
                src={assets.instagram_icon}
                alt="Instagram"
                className="w-5"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="mt-12 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Find Us on Map</h2>
        <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg overflow-hidden">
          {/* Replace with your actual map embed code */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215573291234!2d-73.98784492416493!3d40.74844097138989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1623251157714!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Green Cart Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
