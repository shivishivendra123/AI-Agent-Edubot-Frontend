import { useRef, useState, useEffect } from "react";
import ChatMCQ from "./mcq_view";

export default function ChatView() {
  const [unevaluatedTests, setUnevaluatedTests] = useState([]);
  const [evaluatedTests, setEvaluatedTests] = useState([]);
  const fileInputRef = useRef();
  const [sel_file, setSelFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [showLoader, setShowLoader] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const chat_message = useRef();
  const chatEndRef = useRef();

  const [chat_messages, setChatMessages] = useState([
    {
      bot: "👋 Hey! I’m Edubot. Upload your course material (PDF) → I’ll create MCQs → Summarize → Save coursework → Track students → Announcements → PPTs",
    },
  ]);

  const loadUnEvaluatedTest = async () => {
    const response = await fetch(`http://127.0.0.1:8000/get_unevaluated_tests`);
    const data = await response.json();
    setUnevaluatedTests(data);
  };

  const loadEvaluatedTest = async () => {
    const response = await fetch(`http://127.0.0.1:8000/get_evaluated_tests`);
    const data = await response.json();
    setEvaluatedTests(data);
  };

  useEffect(() => {
    loadUnEvaluatedTest();
    loadEvaluatedTest();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat_messages, isTyping]);

  const handleFileClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelFile(file);
      setFileName(file.name); // ✅ store file name for display
    }
  };

  const HandleSendButton = async () => {
    if (!chat_message.current.value.trim()) return;
    setShowLoader(true);

    const req_data = {
      conversation_id: "123",
      file_id: fileName,
      prompt: chat_message.current.value,
    };

    setChatMessages((prev) => [...prev, { user: chat_message.current.value }]);
    setIsTyping(true);

    try {
      let res = await fetch("http://127.0.0.1:8000/conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req_data),
      });

      res = await res.json();

      setTimeout(() => {
        setChatMessages((prev) => [...prev, { bot: res.output }]);
        setIsTyping(false);
      }, 600); // Delay for typing effect
    } catch {
      alert("Something went wrong!");
      setIsTyping(false);
    } finally {
      setShowLoader(false);
    }
  };

  const handleUploadFile = async () => {
    if (!sel_file) {
      alert("Please select a file first!");
      return;
    }
    const formData = new FormData();
    formData.append("file", sel_file);
    try {
      const res = await fetch("http://127.0.0.1:8000/uploadFile", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      alert("File uploaded as: " + result.filename);
      setFileName(result.file_gid);
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black text-white flex">
      {/* LEFT NAV */}
      <div className="hidden md:flex flex-col w-20 border-r border-neutral-800 p-4 space-y-6 items-center">
        <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          Edu
        </span>
        <button className="p-2 hover:bg-neutral-800 rounded-full transition-all">
          🏠
        </button>
        <button className="p-2 hover:bg-neutral-800 rounded-full transition-all">
          📂
        </button>
        <button className="p-2 hover:bg-neutral-800 rounded-full transition-all">
          📊
        </button>
      </div>

      {/* CENTER CHAT */}
      <div className="flex-1 border-r border-neutral-800 flex flex-col">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 backdrop-blur bg-black/60 border-b border-neutral-800 p-4 font-bold text-lg">
          💬 Edubot Chat
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chat_messages.map((msg, index) =>
            Object.keys(msg)[0] === "bot" ? (
              <div key={index} className="flex items-start gap-3 animate-fadeIn">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  🤖
                </div>
                <div className="bg-neutral-800 rounded-2xl p-3 max-w-xl">
                  <ChatMCQ response={msg.bot} />
                </div>
              </div>
            ) : (
              <div key={index} className="flex justify-end animate-fadeIn">
                <div className="bg-blue-500 rounded-2xl p-3 max-w-xl">
                  {msg.user}
                </div>
              </div>
            )
          )}
          {isTyping && (
            <div className="flex items-center gap-2 text-neutral-400">
              <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center">
                🤖
              </div>
              <div className="animate-pulse">Typing...</div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="sticky bottom-0 p-3 bg-black/70 backdrop-blur border-t border-neutral-800 flex gap-2 items-center">
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            className="p-2 hover:bg-neutral-800 rounded-full"
            onClick={handleFileClick}
          >
            📎
          </button>

          {/* ✅ Show selected file name */}
          {fileName && (
            <span className="text-xs text-neutral-400 truncate max-w-[120px]">
              {fileName}
            </span>
          )}

          <button
            className="px-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 rounded-full text-sm"
            onClick={handleUploadFile}
          >
            Upload
          </button>
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 bg-neutral-900 rounded-full px-4 text-sm outline-none"
            ref={chat_message}
            id="cht_msg"
          />
          {showLoader ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            <button
              className="px-4 py-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 rounded-full text-sm"
              onClick={HandleSendButton}
            >
              Send
            </button>
          )}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="hidden lg:flex flex-col w-80 p-4 space-y-6">
        {/* Unevaluated */}
        <div>
          <h2 className="font-bold text-lg mb-3">📝 Unevaluated Tests</h2>
          <div className="space-y-2">
            {unevaluatedTests.map((test, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-neutral-900 p-3 rounded-xl hover:bg-neutral-800 transition-all"
              >
                <span className="truncate">{test}</span>
                <div className="flex gap-1">
                  <button
                    className="text-xs px-2 py-1 border border-blue-400 rounded-full hover:bg-blue-500 hover:text-white transition-all"
                    onClick={() =>
                      (document.getElementById("cht_msg").value = `evaluate test_id ${test}`)
                    }
                  >
                    Eval
                  </button>
                  <button
                    className="text-xs px-2 py-1 border border-neutral-500 rounded-full hover:bg-neutral-700 transition-all"
                    onClick={() => navigator.clipboard.writeText(test)}
                  >
                    📋
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evaluated */}
        <div>
          <h2 className="font-bold text-lg mb-3">✅ Evaluated Tests</h2>
          <div className="space-y-2">
            {evaluatedTests.map((test, index) => (
              <div
                key={index}
                className="bg-neutral-900 p-3 rounded-xl hover:bg-neutral-800 transition-all"
              >
                <span className="break-words">
                  {test}{" "}
                  <a
                    className="text-blue-400 hover:underline"
                    href={`http://localhost:5173/evaluation_report/${test}`}
                  >
                    View
                  </a>
                </span>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full hover:opacity-90 transition-all">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
