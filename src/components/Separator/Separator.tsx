import "./Separator.css";

export default function Separator({
  text = "this is a placeholder text, you should replace it on the component instance",
  speed = 30,
}) {
  const items = Array(6).fill(text);

  return (
    <div className="separator">
      <div
        className="separator-track"
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="separator-group">
          {items.map((t, i) => (
            <span key={i} className="separator-text">
              {t}
            </span>
          ))}
        </div>

        <div className="separator-group">
          {items.map((t, i) => (
            <span key={`dup-${i}`} className="separator-text">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
