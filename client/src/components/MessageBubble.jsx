import { Stethoscope, User } from "lucide-react";
import { formatTime } from "../utils/format";

const MessageBubble = ({ message }) => {
  const isBot = message.sender === "bot";

  return (
    <div className={`flex items-start gap-3 msg-in ${isBot ? "" : "flex-row-reverse"}`}>
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
          isBot ? "bg-sand-400/30 text-espresso-900" : "bg-espresso-900 text-sand-400"
        }`}
      >
        {isBot ? <Stethoscope className="w-4 h-4" /> : <User className="w-4 h-4" />}
      </div>
      <div className={`max-w-[75%] flex flex-col ${isBot ? "items-start" : "items-end"}`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line shadow-sm ${
            isBot
              ? "bg-white text-espresso-900 rounded-tl-sm"
              : "bg-espresso-900 text-sand-50 rounded-tr-sm"
          }`}
        >
          {message.text}
        </div>
        <span className="text-[11px] text-espresso-900/40 mt-1 px-1">
          {formatTime(message.time)}
        </span>
      </div>
    </div>
  );
};

export default MessageBubble;
