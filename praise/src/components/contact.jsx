import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Captured Form Data:", formData); // just logs for now
    navigate("/"); // redirects back to Home Page
  };

  return (
    <div className="bg-indigo-800 min-h-screen flex items-center justify-center p-10">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl grid md:grid-cols-2 overflow-hidden">

        {/* Contact Information Panel */}
        <div className="bg-indigo-900 text-white p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
          <p className="text-indigo-200 mb-6">
            Feel free to reach out with any questions or project inquiries.
            We’d love to collaborate with you!
          </p>
          <ul className="space-y-3 text-indigo-100">
            <li>
              <b>Phone:</b>{" "}
              <a href="tel:+16472849405" className="hover:underline hover:text-indigo-300">
                +1 (647) 284-9405
              </a>
            </li>
            <li>
              <b>Email:</b>{" "}
              <a href="mailto:alfredpraise9@gmail.com" className="hover:underline hover:text-indigo-300">
                alfredpraise9@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div className="p-10">
          <h2 className="text-2xl font-bold text-indigo-800 mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>

            <input
              type="text"
              name="contactNumber"
              placeholder="Contact Number"
              value={formData.contactNumber}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message..."
              value={formData.message}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none h-28"
              required
            />

            <button
              type="submit"
              className="w-full bg-indigo-700 text-white py-3 rounded-lg font-semibold hover:bg-indigo-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;


