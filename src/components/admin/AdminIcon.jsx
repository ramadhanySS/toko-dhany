const iconPaths = {
  activity: "M3 12h4l3-8 4 16 3-8h4",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4",
  box: "m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10",
  calendar: "M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16",
  chart: "M3 3v18h18 M7 14l4-4 4 3 6-7",
  chevron: "m9 18 6-6-6-6",
  download: "M12 3v12m-5-5 5 5 5-5 M4 17v4h16v-4",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  menu: "M4 6h16M4 12h16M4 18h16",
  package: "m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7m-9 4v10",
  plus: "M12 5v14m-7-7h14",
  search: "m20 20-4.5-4.5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5v2m0 14v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64",
  shop: "M3 10h18l-2-7H5l-2 7Zm2 0v11h14V10M9 21v-7h6v7",
  shoppingBag: "M5 8h14l1 13H4L5 8Zm4 0a3 3 0 0 1 6 0",
  users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm6-7a4 4 0 0 1 0 8m2 4a4 4 0 0 1 2 3v2",
};

export default function AdminIcon({ name, className = "" }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name] ?? iconPaths.grid} />
    </svg>
  );
}
