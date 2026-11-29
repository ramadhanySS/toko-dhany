import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import ShopBenefits from "../../components/shop/ShopBenefits";

const contactDetails = [
  {
    title: "Address",
    icon: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    content: (
      <address>
        400 University Drive, Suite 200
        <br />
        Coral Gables, FL 33134, USA
      </address>
    ),
  },
  {
    title: "Phone",
    icon: (
      <path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-4-4l2-2-2-5Z" />
    ),
    content: (
      <p>
        Mobile: +1 (305) 555-0146
        <br />
        Support: +1 (305) 555-0100
      </p>
    ),
  },
  {
    title: "Working Time",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    content: (
      <p>
        Monday-Friday: 9:00 AM - 10:00 PM
        <br />
        Saturday-Sunday: 9:00 AM - 9:00 PM
      </p>
    ),
  },
];

export default function ContactPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(
      "The contact form is not connected yet. Your message has not been sent.",
    );
  }

  return (
    <>
      <PageBanner title="Contact" />
      <section className="mx-auto w-full max-w-[1120px] px-[clamp(1rem,5vw,2rem)] py-[clamp(2.75rem,7vw,5rem)]">
        <header className="mx-auto mb-[clamp(2.5rem,6vw,4.5rem)] max-w-[48rem] text-center">
          <h2 className="mb-3 text-[clamp(1.7rem,4vw,2.25rem)] text-[#242424]">
            Get In Touch With Us
          </h2>
          <p className="m-0 text-[0.92rem] leading-[1.65] text-[#898989]">
            For more information about our products and services, please feel
            free to drop us an email. Our staff is always here to help you.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-[clamp(2.5rem,6vw,5rem)] min-[760px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] min-[760px]:gap-[clamp(3rem,8vw,7rem)]">
          <div className="flex flex-col gap-8">
            {contactDetails.map((detail) => (
              <article
                className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3"
                key={detail.title}
              >
                <svg
                  className="mt-1 h-6 w-6 fill-none stroke-[#242424] stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {detail.icon}
                </svg>
                <div>
                  <h3 className="mb-1 text-[1.1rem] text-[#242424]">
                    {detail.title}
                  </h3>
                  <div className="text-[0.9rem] leading-[1.6] text-[#242424]">
                    {detail.content}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-[0.65rem]">
              <label
                className="text-[0.9rem] font-semibold text-[#242424]"
                htmlFor="contact-name"
              >
                Your name
              </label>
              <input
                className="min-h-[3.4rem] w-full rounded-[0.45rem] border border-[#9f9f9f] bg-white px-4 py-[0.9rem] text-sm text-[#242424] placeholder:text-[#aaa] focus:border-[#b88e2f] focus:outline-2 focus:outline-[#b88e2f]/20"
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Abc"
                required
              />
            </div>
            <div className="flex flex-col gap-[0.65rem]">
              <label
                className="text-[0.9rem] font-semibold text-[#242424]"
                htmlFor="contact-email"
              >
                Email address
              </label>
              <input
                className="min-h-[3.4rem] w-full rounded-[0.45rem] border border-[#9f9f9f] bg-white px-4 py-[0.9rem] text-sm text-[#242424] placeholder:text-[#aaa] focus:border-[#b88e2f] focus:outline-2 focus:outline-[#b88e2f]/20"
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Abc@def.com"
                required
              />
            </div>
            <div className="flex flex-col gap-[0.65rem]">
              <label
                className="text-[0.9rem] font-semibold text-[#242424]"
                htmlFor="contact-subject"
              >
                Subject
              </label>
              <input
                className="min-h-[3.4rem] w-full rounded-[0.45rem] border border-[#9f9f9f] bg-white px-4 py-[0.9rem] text-sm text-[#242424] placeholder:text-[#aaa] focus:border-[#b88e2f] focus:outline-2 focus:outline-[#b88e2f]/20"
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="This is an optional"
              />
            </div>
            <div className="flex flex-col gap-[0.65rem]">
              <label
                className="text-[0.9rem] font-semibold text-[#242424]"
                htmlFor="contact-message"
              >
                Message
              </label>
              <textarea
                className="min-h-32 w-full resize-y rounded-[0.45rem] border border-[#9f9f9f] bg-white px-4 py-[0.9rem] text-sm text-[#242424] placeholder:text-[#aaa] focus:border-[#b88e2f] focus:outline-2 focus:outline-[#b88e2f]/20"
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Hi! I'd like to ask about..."
                required
              />
            </div>
            <button
              className="min-h-12 rounded bg-[#b88e2f] px-10 py-3 text-white transition-colors hover:bg-[#967323] min-[760px]:w-fit min-[760px]:min-w-48"
              type="submit"
            >
              Submit
            </button>
            {message ? (
              <p
                className="m-0 border-l-[3px] border-[#b88e2f] bg-[#fbf7ed] px-4 py-3 text-[0.82rem] leading-6 text-[#6d5520]"
                role="status"
              >
                {message}
              </p>
            ) : null}
          </form>
        </div>
      </section>
      <ShopBenefits />
    </>
  );
}
