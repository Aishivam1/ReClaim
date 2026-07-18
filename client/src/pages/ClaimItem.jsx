import { useParams } from "react-router-dom";

function ClaimItem() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-parchment py-12">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-10">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-brass mb-2">
            Claim Request
          </p>

          <h1 className="font-display text-4xl text-ink mb-8">
            Claim Found Item
          </h1>

          <form className="space-y-6">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Student Name
              </label>

              <input
                type="text"
                className="w-full border border-ink/15 rounded-md px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Enrollment Number
              </label>

              <input
                type="text"
                className="w-full border border-ink/15 rounded-md px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Mobile Number
              </label>

              <input
                type="text"
                className="w-full border border-ink/15 rounded-md px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                College Email
              </label>

              <input
                type="email"
                className="w-full border border-ink/15 rounded-md px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Hidden Identification Details
              </label>

              <textarea
                rows="4"
                className="w-full border border-ink/15 rounded-md px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-2">
                Additional Notes
              </label>

              <textarea
                rows="3"
                className="w-full border border-ink/15 rounded-md px-4 py-3"
              />
            </div>

            <button className="w-full bg-brass hover:bg-brass-dark text-white py-3 rounded-md font-display transition">
              Submit Claim Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ClaimItem;
