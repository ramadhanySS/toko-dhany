import { useState } from "react";

function Footer() {
  const [newsletterMessage, setNewsletterMessage] = useState("");

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    setNewsletterMessage("Newsletter sign-up is not connected yet.");
  }

  return (
    <footer
      id="contact"
      className="footer mt-5 flex flex-col gap-[clamp(32px,5vw,48px)] border-t border-[#b3b3b3] px-[clamp(16px,7vw,100px)] pb-[38px] pt-[clamp(32px,5vw,48px)]"
    >
      <div className="top-footer flex flex-wrap items-start justify-between gap-5">
        <div className="copyright flex flex-[1_1_220px] flex-col gap-10">
          <h2>Furniro.</h2>
          <address className="max-w-[260px] text-[#9f9f9f] not-italic">
            400 University Drive Suite 200 Coral Gables,
            <br />
            FL 33134 USA
          </address>
        </div>

        <nav
          className="links flex flex-[1_1_120px] flex-col gap-10"
          aria-label="Footer links"
        >
          <p className="text-[#9f9f9f]">Links</p>
          <a className="text-black" href="#home">
            Home
          </a>
          <a className="text-black" href="#shop">
            Shop
          </a>
          <span className="text-black">About</span>
          <a className="text-black" href="#contact">
            Contact
          </a>
        </nav>

        <div className="help flex flex-[1_1_120px] flex-col gap-10">
          <p className="text-[#9f9f9f]">Help</p>
          <span>Payment Option</span>
          <span>Return</span>
          <span>Privacy Policies</span>
        </div>

        <div className="newsletter flex flex-[1_1_220px] flex-col gap-5">
          <p className="text-[#9f9f9f]">Newsletter</p>
          <form
            className="flex flex-wrap gap-3"
            onSubmit={handleNewsletterSubmit}
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              className="min-w-0 max-w-full border-b border-black bg-transparent"
              type="email"
              id="newsletter-email"
              name="email"
              placeholder="Enter Your Email Address"
              autoComplete="email"
              required
            />
            <button
              className="border-0 border-b border-black bg-transparent"
              type="submit"
            >
              Subscribe
            </button>
          </form>
          <p className="text-sm" role="status" aria-live="polite">
            {newsletterMessage}
          </p>
        </div>
      </div>

      <div className="bottom-footer border-t border-[#b3b3b3] pt-[35px]">
        <p>© {new Date().getFullYear()} Furniro. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
