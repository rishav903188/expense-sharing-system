import API from "../api";

export default function ResetButton() {
  const handleReset = async () => {
    const confirmReset = window.confirm(
      "Are you sure? This will delete all members and expenses.",
    );

    if (!confirmReset) return;

    await API.delete("/reset");
    window.location.reload();
  };

  return (
    <div className="card">
      <button className="danger" onClick={handleReset}>
        Reset All Data
      </button>
    </div>
  );
}
