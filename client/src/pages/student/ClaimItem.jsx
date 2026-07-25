import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  claimItem,
  updateClaim,
  getFoundItemById,
} from "../../api/foundItemApi";

function ClaimItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    phone: "",
    email: "",
    hiddenIdentification: "",
    additionalNotes: "",
  });
  const [isEditMode, setIsEditMode] = useState(false);
  useEffect(() => {
    loadItem();
  }, []);
  const loadItem = async () => {
    const response = await getFoundItemById(id);

    if (response.success) {
      const item = response.data;

      if (item.claimDetails) {
        setFormData({
          phone: item.claimDetails.phone || "",
          email: item.claimDetails.email || "",
          hiddenIdentification: item.claimDetails.hiddenIdentification || "",
          additionalNotes: item.claimDetails.additionalNotes || "",
        });
        setIsEditMode(true);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.hiddenIdentification.trim() ||
      !formData.additionalNotes.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setError("");

    let response;

    if (isEditMode) {
      response = await updateClaim(id, formData);
    } else {
      response = await claimItem(id, formData);
    }

    if (response.success) {
      alert("Claim request submitted successfully!");
      navigate("/found-items");
    } else {
      setError(response.message || "Failed to submit claim.");
    }
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-parchment py-12">
      <div className="max-w-3xl mx-auto">
        <Link
          to={`/found-items/${id}`}
          className="group mb-8 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-ink/60 hover:text-brass transition-colors"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Back to Item Details
        </Link>
        <div className="bg-white rounded-lg shadow-lg p-10">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-brass mb-2">
            Claim Request
          </p>

          <h1 className="font-display text-4xl text-ink mb-8">
            Claim Found Item
          </h1>
          {error && (
            <div className="mb-4 rounded-md border border-red-300 bg-red-50 p-3 text-red-700">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Student Name
              </label>

              <input type="text" value={user?.name || ""} readOnly />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Enrollment Number
              </label>

              <input type="text" value={user?.userId || ""} readOnly />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Mobile Number
              </label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-ink/15 rounded-md px-4 py-3"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                College Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-ink/15 rounded-md px-4 py-3"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Hidden Identification Details
              </label>

              <textarea
               className="w-full border border-ink/15 rounded-md px-4 py-3"
                name="hiddenIdentification"
                value={formData.hiddenIdentification}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Additional Notes
              </label>
              <textarea
               className="w-full border border-ink/15 rounded-md px-4 py-3"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brass hover:bg-brass-dark text-white py-3 rounded-md font-display transition"
            >
              {isEditMode ? "Update Claim" : "Submit Claim Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ClaimItem;
