
import React, { useContext } from "react";
import "./footer.css";

import { DarkModeContext } from "../DarkModeContext/DarkModeContext";
import { LanguageContext } from "../LanguageContext/LanguageContext";

import {
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaTiktok,
  FaEnvelope
} from "react-icons/fa";

export default function Footer() {
  const { darkMode } = useContext(DarkModeContext);
  const { texts } = useContext(LanguageContext);

  const footerTexts = texts?.footer || {};

  return (
    <footer
      className={`footer ${darkMode ? "dark" : "light"}`}
      dir={texts?.direction || "ltr"}
    >
      <div className="footer-content">

        {/* Contact Links */}
        <div className="footer-section contact-section">

          <a
            href="https://wa.me/201000223587"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link whatsapp-link"
            aria-label="WhatsApp"
          >
            <FaWhatsapp className="icon" />
            <span>{footerTexts.whatsapp || "WhatsApp"}</span>
          </a>

          <a
            href="https://www.linkedin.com/in/ahmed-osama-alhayg/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link linkedin-link"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="icon" />
            <span>{footerTexts.linkedin || "LinkedIn"}</span>
          </a>

          <a
            href="mailto:ao358943@gmail.com"
            className="contact-link email-link"
            aria-label="Email"
          >
            <FaEnvelope className="icon" />
            <span>{footerTexts.email || "Email"}</span>
          </a>

        </div>

        {/* Social Media */}
        <div className="footer-section social-section">

          <a
            href="https://www.facebook.com/groups/553694767794956"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook />
          </a>

          <a
            href="https://x.com/codelighteg"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
          >
            <FaTwitter />
          </a>

          <a
            href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=yem0rp3"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.youtube.com/@CodeLightEgypt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <FaYoutube />
          </a>

          <a
            href="https://github.com/ahmedosamasamir"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.tiktok.com/@code.light.eg?_t=ZS-8wjeS3PDKnH&_r=1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
          >
            <FaTiktok />
          </a>

        </div>

        {/* Copyright */}
        <div className="footer-section copyright">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {footerTexts.rights || "All Rights Reserved"}
          </p>
        </div>

      </div>
    </footer>
  );
}
