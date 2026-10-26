import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: assets.facebook_icon,
      url: "https://www.facebook.com/",
    },
    {
      name: "Twitter",
      icon: assets.twitter_icon,
      url: "https://twitter.com/",
    },
    {
      name: "Instagram",
      icon: assets.instagram_icon,
      url: "https://www.instagram.com/",
    },
  ];

  return (
    <footer className="border-t border-gray-200 bg-white text-gray-600 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 dark:text-gray-400">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
        {/* Main Footer */}
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Logo & Description */}
          <div className="flex flex-col items-center sm:items-start">
            <a
              href="/"
              aria-label="NextHire Home"
              className="inline-flex items-center rounded-lg bg-white px-3 py-2"
            >
              <img
                src={assets.logo}
                alt="NextHire"
                className="h-9 w-auto object-contain"
              />
            </a>

            <p className="mt-3 max-w-sm text-center text-sm leading-6 text-gray-500 dark:text-gray-400 sm:text-left">
              Connecting talent with opportunities. Build your future with us.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <img
                  src={social.icon}
                  alt=""
                  className="h-4 w-4 object-contain dark:brightness-0 dark:invert"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-5 text-center text-xs sm:flex-row sm:text-sm dark:border-slate-800">
          <p>© {new Date().getFullYear()} NextHire. All rights reserved.</p>

          <p>
            Made with <span className="text-red-500">♥</span> for your future.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
