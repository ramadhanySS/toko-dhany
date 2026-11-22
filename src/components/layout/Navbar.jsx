import logo from "../../assets/images/logo.png";

function NavBar() {
  return (
    <nav className="navbar flex flex-wrap items-center justify-between gap-5 px-[clamp(16px,5vw,100px)] py-6 max-sm:justify-center">
      <a className="logo w-[min(185px,40vw)]" href="/" aria-label="Furniro home">
        <img className="w-full" src={logo} alt="Furniro" />
      </a>
      <div className="nav-link flex flex-wrap justify-center gap-[clamp(16px,4vw,75px)]">
          <a className="text-black no-underline" href="#home">
            Home
          </a>
          <a className="text-black no-underline" href="#shop">
            Shop
          </a>
          <a className="text-black no-underline" href="#about">
            About
          </a>
          <a className="text-black no-underline" href="#contact">
            Contact
          </a>
      </div>
      <div className="icon-section flex items-center gap-[clamp(12px,2vw,20px)]">
          <svg
            className="alert w-7"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <path
              fill="currentColor"
              d="M20 12V7h2v6h-2m0 4h2v-2h-2m-10-2c2.67 0 8 1.34 8 4v3H2v-3c0-2.66 5.33-4 8-4m0-9a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 10.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1m0-9A2.1 2.1 0 0 0 7.9 8a2.1 2.1 0 0 0 2.1 2.1A2.1 2.1 0 0 0 12.1 8A2.1 2.1 0 0 0 10 5.9"
            />
          </svg>
          <svg
            className="w-7"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <path
              fill="currentColor"
              d="M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5l-1.5 1.5l-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16A6.5 6.5 0 0 1 3 9.5A6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14S14 12 14 9.5S12 5 9.5 5"
            />
          </svg>
          <svg
            className="w-7"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 3C4.239 3 2 5.216 2 7.95c0 2.207.875 7.445 9.488 12.74a.99.99 0 0 0 1.024 0C21.126 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3s-5 3-5 3s-2.239-3-5-3"
            />
          </svg>
          <svg
            className="w-7"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M2 1.25a.75.75 0 0 0 0 1.5h1.182a.75.75 0 0 1 .744.654l1.354 10.45c.046.354.158.684.323.98a2.501 2.501 0 0 0 .647 4.916h.128a2.25 2.25 0 1 0 4.244 0h5.756a2.25 2.25 0 1 0 4.244 0H21a.75.75 0 0 0 0-1.5H6.25a1 1 0 1 1 0-2h12.49a3.25 3.25 0 0 0 3.233-2.924l.772-7.65a1.75 1.75 0 0 0-1.741-1.926H5.484l-.07-.54a2.25 2.25 0 0 0-2.232-1.96zm16.5 18.5a.75.75 0 1 0 0 1.5a.75.75 0 0 0 0-1.5m-10.75.75a.75.75 0 1 1 1.5 0a.75.75 0 0 1-1.5 0m10.99-5.75c.898 0 1.65-.68 1.74-1.574l.773-7.65a.25.25 0 0 0-.249-.276H5.678l1.09 8.41a1.25 1.25 0 0 0 1.24 1.09z"
              clipRule="evenodd"
            />
          </svg>
          <span
            id="cart-count"
            className="cart-count text-sm font-semibold"
            aria-live="polite"
            aria-label="Items in cart"
          >
            0
          </span>
      </div>
    </nav>
  );
}

export default NavBar;
