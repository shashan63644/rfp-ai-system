import { useParams } from "react-router-dom";

export default function RfpDetail() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold mb-4">
        RFP Details
      </h1>

      <p className="text-gray-600 mb-6">
        RFP ID: {id}
      </p>

      <div className="bg-white p-5 rounded shadow">
        <p><strong>Status:</strong> OPEN</p>
        <p><strong>Vendors:</strong> 3</p>
        <p className="mt-3">
          <strong>AI Summary:</strong><br />
          Price, timeline, and scope extracted automatically.
        </p>
      </div>
    </div>
  );
}