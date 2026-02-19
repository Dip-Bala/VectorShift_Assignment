import { useState } from 'react';
import { useStore } from '../store';

export const SubmitButton = () => {
  const nodes = useStore(state => state.nodes);
  const edges = useStore(state => state.edges);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);

    } catch (error) {
      console.error(error);
      setResult({ error: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex justify-center h-fit">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="
            bg-indigo-600
            text-white
            rounded-md
            px-4 py-2
            text-sm font-medium
            transition
            hover:bg-indigo-700
            disabled:opacity-60
            disabled:cursor-not-allowed
          "
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>

      {result && (
        <ResultModal result={result} onClose={() => setResult(null)} />
      )}
    </>
  );
};

const ResultModal = ({ result, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 top-40 right-0 text-white">
      <div className="bg-[color:var(--bg-1)] rounded-lg shadow-xl p-6 w-80 animate-fadeIn">
        
        {result.error ? (
          <div className="text-red-400 text-sm">
            Something went wrong while parsing the pipeline.
          </div>
        ) : (
          <>
            <h2 className="text-lg font-semibold mb-4">
              Pipeline Analysis
            </h2>

            <div className="space-y-2 text-sm">
              <div>
                <span className="">Nodes:</span> {result.num_nodes}
              </div>
              <div>
                <span className="">Edges:</span> {result.num_edges}
              </div>
              <div>
                <span className="">Is DAG:</span>{" "}
                {result.is_dag ? "Yes" : "No"}
              </div>
            </div>
          </>
        )}

        <button
          onClick={onClose}
          className="
            mt-6 w-full
            bg-indigo-600
            text-white
            rounded-md
            py-2
            text-sm
            hover:bg-indigo-700
            transition
          "
        >
          Close
        </button>
      </div>
    </div>
  );
};
