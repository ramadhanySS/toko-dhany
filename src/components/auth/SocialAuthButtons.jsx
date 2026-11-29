export default function SocialAuthButtons({ onUnavailable }) {
  return (
    <div className="auth-social-buttons">
      <button type="button" onClick={() => onUnavailable("Google")}>
        <span className="auth-google-mark" aria-hidden="true">
          G
        </span>
        Continue with Google
      </button>
      <button type="button" onClick={() => onUnavailable("Apple")}>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M16.4 12.8c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.6.6 1.8-1 2.4-2a9 9 0 0 0 1.1-2.2 3.4 3.4 0 0 1-1.9-3.1ZM14.4 6.8a3.5 3.5 0 0 0 .8-2.5 3.6 3.6 0 0 0-2.3 1.2 3.3 3.3 0 0 0-.8 2.4 3 3 0 0 0 2.3-1.1Z" />
        </svg>
        Continue with Apple
      </button>
    </div>
  );
}
