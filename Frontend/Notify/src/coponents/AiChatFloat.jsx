import { useEffect, useRef, useState } from "react";
import { MdOutlineChat, MdClose } from "react-icons/md";
import "../coponents/AiChatFloat.css";
import { use } from "react";
import { useDispatch } from "react-redux";
import { AddNotesAsycThunk } from "../reduxSystem/NotesReducer";

export default function AiChatFloat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([
    { role: "bot", text: "Hi! Tell me what you need and I’ll draft a note for you." },
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, open]);


  const notePreviewAsync = async (message) => {
    const response = await fetch("http://localhost:8000/api/ai/generate-note/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data?.error || "AI request failed");
    }
    return data;
  };

  const handleSend = async () => {
    const msg = input.trim();
    if (!msg || loading) return;

    // add user message
    setChat((prev) => [...prev, { role: "user", text: msg }]);
    setInput("");
    setLoading(true);

    try {
      const data = await notePreviewAsync(msg);

      // pick what to show in chat
      const botText =
        data.reply ||
        "I prepared a note preview. Click Create if you want to save it.";

      const preview = {
        title: data.title,
        body: data.body,
        category: data.category,
      };

      setChat((prev) => [
        ...prev,
        {
          role: "bot",
          text: botText,
          preview,
        },
      ]);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        { role: "bot", text: `Error: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  };
  const dispatch = useDispatch();
  console.log("Creating note:");
  const createNote = async (preview) => {
    dispatch(AddNotesAsycThunk(preview)).onwrap((data)=>{
      console.log("Note created:", data);
    }).catch((err)=>{
      console.error("Error creating note:", err);
    });
    setChat((prev) => [
      ...prev,
      { role: "bot", text: `✅ Created note: ${data.title || preview.title}` },
    ]);
  };

  return (
    <>
      {!open && (
        <button
          className="ai-float-btn"
          onClick={() => setOpen(true)}
          aria-label="Open AI Chat"
          type="button"
        >
          <MdOutlineChat size={22} />
          <span className="ai-float-text">AI Chat</span>
        </button>
      )}

      {open && (
        <div className="ai-popup">
          <div className="ai-popup-header">
            <div>
              <div className="ai-popup-title">AI Assistant</div>
              <div className="ai-popup-sub">
                Chat with me. I can draft notes/tasks for you.
              </div>
            </div>
            <button
              className="ai-close"
              onClick={() => setOpen(false)}
              aria-label="Close AI Chat"
              type="button"
            >
              <MdClose size={20} />
            </button>
          </div>

          <div className="ai-popup-body">
            {chat.map((m, idx) => (
              <div key={idx} className={`ai-msg ai-msg-${m.role}`}>
                <p>{m.text}</p>

                {m.preview?.title && (
                  <div className="ai-preview-card">
                    <div className="ai-preview-title">{m.preview.title}</div>
                    <div className="ai-preview-body" style={{ whiteSpace: "pre-wrap" }}>
                      {m.preview.body}
                    </div>
                    <div className="ai-preview-meta">
                      <span>Category : </span>{m.preview.category || "PERSONAL"}
                    </div>

                    <button
                      className="ai-create"
                      type="button"
                      onClick={() => createNote(m.preview)}
                    >
                      Create Note
                    </button>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="ai-msg ai-msg-bot">Thinking…</div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="ai-popup-footer">
            <input
              className="ai-input"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
            />
            <button className="ai-send" onClick={handleSend} type="button" disabled={loading}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
