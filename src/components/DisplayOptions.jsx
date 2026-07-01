export default function DisplayOptions() {
  return (
    <div className="sidebar-card">

      <h3>Display Options</h3>

      <label>
        <input type="checkbox" defaultChecked />
        Show Panels
      </label>

      <label>
        <input type="checkbox" defaultChecked />
        Show Fold Lines
      </label>

      <label>
        <input type="checkbox" />
        Wireframe
      </label>

    </div>
  );
}