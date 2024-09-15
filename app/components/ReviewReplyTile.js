import { formatDate } from "@/app/api/lib/utils";

export default function ReviewReply({ reply, replyDate }) {
    return (
      <div className="pl-6 mt-4 border-l-2 border-gray-300">
        {/* Owner Info */}
        <div className="flex items-center mb-1">
          <span className="font-semibold text-gray-700 mr-2">Response from owner</span>
          <span className="text-xs text-gray-500">{formatDate(replyDate)}</span>
        </div>
        {/* Reply content */}
        <div className="text-gray-800">{reply}</div>
      </div>
    );
  }
  