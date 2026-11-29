import { useNavigate } from "../../routes/NavigationContext";

export default function AppLink({ to, onClick, target, ...props }) {
  const navigate = useNavigate();

  function handleClick(event) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== "_self")
    ) {
      return;
    }

    event.preventDefault();
    navigate(to);
  }

  return (
    <a
      href={to}
      target={target}
      {...props}
      onClick={handleClick}
    />
  );
}
