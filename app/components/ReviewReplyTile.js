import { formatDate } from "@/app/api/lib/utils";

export default function ReviewReply({ reply, replyDate }) {
  return (
    <div className="w-full border-l-2 border-gray-300 pl-6">
      {/* Owner Info */}
      <div className="mb-1 flex items-center">
        <span className="mr-2 font-semibold text-gray-700">
          Response from owner
        </span>
        <span className="text-xs text-gray-500">{formatDate(replyDate)}</span>
      </div>
      {/* Reply content */}
      <div className="whitespace-normal break-words text-gray-800">{reply}</div>
    </div>
  );
}
