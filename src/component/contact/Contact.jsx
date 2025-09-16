import React, { useRef } from "react";
import "./contact.css";
import emailjs from "@emailjs/browser";
import { MdOutlineEmail } from "react-icons/md";
import { RiMessageLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";
const ContactData = [
  {
    id: 1,
    icon: <MdOutlineEmail />,
    title: "Email",
    info: "kemo26800@gmail.com",
    link: "mailto:kemo26800@gmail.com",
  },
  {
    id: 2,
    icon: <RiMessageLine />,
    title: "Messenger",
    info: "KareemMostafa",
    link: "https://www.facebook.com/kareem.mostafa.777778",
  },
  {
    id: 3,
    icon: <BsWhatsapp />,
    title: "WhatsApp",
    info: "01142570416",
    link: "https://api.whatsapp.com/send?phone=201142570416",
  },
];
const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_y82qvxa",
      "template_9wtjzbg",
      form.current,
      "bdpFskHKd4uOmJKAf"
    );
    e.target.reset();
  };
  return (
    <>
      <section className="contact" id="contact">
        <div className="top_section">
          <h5>Git In Touch</h5>
          <h2>Contact Me</h2>
        </div>

        <div className="container contact_container">
          <div className="contact_options">
            {ContactData.map(({ id, icon, title, info, link }) => (
              <article key={id} className="contact_option">
                {icon}
                <h4>{title}</h4>
                <h5>{info}</h5>
                <a href={link} target="_blank" rel="noreferrer">
                  Send a message
                </a>
              </article>
            ))}
          </div>

          <form ref={form} onSubmit={sendEmail}>
            <input
              type="text"
              placeholder="Your Full Name"
              name="name"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              name="email"
              required
            />
            <textarea
              name="message"
              id=""
              rows={10}
              placeholder="Your Message"
            ></textarea>
            <button className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
