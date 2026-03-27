import ReactMarkdown from "react-markdown";
import { Message } from "@/types";
import { Components } from "react-markdown";

const markdownComponents: Components = {
  code({ node, className, children, ...props }) {
    const isCodeBlock = /language-(\w+)/.exec(className || "");
    return !isCodeBlock ? (
      <code className="bg-gray-200 px-1 py-0.5 rounded text-red-500 font-mono text-xs">
        {children}
      </code>
    ) : (
      <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl my-2 overflow-x-auto font-mono text-xs border border-gray-800 shadow-inner">
        <code>{children}</code>
      </pre>
    );
  },
  p({ children }) {
    return <p className="mb-2 last:mb-0">{children}</p>;
  },
  ul({ children }) {
    return <ul className="list-disc ml-4 mb-2">{children}</ul>;
  },
  ol({ children }) {
    return <ol className="list-decimal ml-4 mb-2">{children}</ol>;
  },
};

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      {/* Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[10px] font-bold mr-2 mt-1 shadow-sm border border-indigo-500/20">
          AI
        </div>
      )}

      {/* Bubble */}
      <div
        className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm transition-all
          ${isUser
            ? "bg-indigo-600 text-white rounded-tr-none hover:bg-indigo-700"
            : "bg-white text-gray-800 rounded-tl-none border border-gray-100 hover:border-gray-200"
          }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="prose prose-sm max-w-none">
            <ReactMarkdown components={markdownComponents}>
              {message.content}
            </ReactMarkdown>
          </div>
        )}
        <div className={`text-[10px] mt-2 flex justify-end opacity-60 ${isUser ? "text-indigo-100" : "text-gray-400"}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-[10px] font-bold ml-2 mt-1 shadow-sm border border-gray-300/50">
          ME
        </div>
      )}
    </div>
  );
}