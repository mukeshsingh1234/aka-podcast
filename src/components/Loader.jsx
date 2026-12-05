import { Wave } from "./Icons.jsx";

export default function Loader({ hidden }) {
  return (
    <div className={`loader ${hidden ? "hide" : ""}`} aria-hidden={hidden}>
      <div className="loader-inner">
        <div className="brush">A<span>K</span>A</div>
        <Wave bars={7} />
      </div>
    </div>
  );
}
