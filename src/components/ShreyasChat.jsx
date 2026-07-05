import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading.jsx";

const CHAT_ENDPOINT =
  import.meta.env.VITE_CHAT_ENDPOINT || "/.netlify/functions/chat";

const GREETING = {
  role: "model",
  content:
    "Shreyas online. I'm an independent AI built by Ravi Dey — ask me anything about him, his work, or his anime takes.",
};

/** Convert a File to a bare base64 string (no data: prefix) + mime type. */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      const base64 = result.split(",")[1] || "";
      resolve({ base64, mimeType: file.type, name: file.name });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ShreyasChat() {
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [attachment, setAttachment] = useState(null); // {base64, mimeType, name}
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const onPickFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setAttachment(await fileToBase64(file));
    } catch {
      setError("Couldn't read that file.");
    }
  };

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if ((!text && !attachment) || loading) return;

    const userMsg = {
      role: "user",
      content: text,
      attachmentName: attachment?.name,
    };
    // Conversational memory: keep the running transcript for context.
    const history = messages
      .filter((m) => m !== GREETING)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history,
          image: attachment
            ? { data: attachment.base64, mimeType: attachment.mimeType }
            : null,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "model", content: data.reply || "…" },
      ]);
    } catch {
      setError("Connection to Shreyas failed. Check the endpoint / API key.");
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content:
            "[offline] I couldn't reach my core just now. Try again in a moment.",
        },
      ]);
    } finally {
      setAttachment(null);
      if (fileRef.current) fileRef.current.value = "";
      setLoading(false);
    }
  };

  return (
    <section id="shreyas" className="container-edge py-24 md:py-36">
      <SectionHeading index="08 — Shreyas AI" title="Talk to Shreyas." kicker="Secure chat" />

      <div className="border hairline bg-black font-mono text-sm">
        {/* terminal chrome */}
        <div className="flex items-center justify-between border-b hairline px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blaze" />
            <span className="h-3 w-3 rounded-full bg-acid" />
            <span className="h-3 w-3 rounded-full bg-paper/40" />
          </div>
          <span className="text-xs uppercase tracking-[0.25em] text-smoke">
            shreyas@sensei ~ %
          </span>
        </div>

        {/* transcript */}
        <div ref={scrollRef} className="h-[420px] space-y-4 overflow-y-auto p-5">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={m.role === "user" ? "text-paper" : "text-acid"}
            >
              <span className="select-none text-smoke">
                {m.role === "user" ? "> you: " : "> shreyas: "}
              </span>
              <span className="whitespace-pre-wrap leading-relaxed">
                {m.content}
              </span>
              {m.attachmentName && (
                <span className="ml-2 text-xs text-smoke">
                  [📎 {m.attachmentName}]
                </span>
              )}
            </motion.div>
          ))}
          {loading && (
            <div className="text-acid">
              <span className="select-none text-smoke">&gt; shreyas: </span>
              <span className="animate-pulse">▍ thinking…</span>
            </div>
          )}
        </div>

        {/* input row */}
        <form onSubmit={send} className="border-t hairline p-3">
          {attachment && (
            <div className="mb-2 flex items-center gap-2 text-xs text-smoke">
              📎 {attachment.name}
              <button
                type="button"
                onClick={() => {
                  setAttachment(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="text-blaze"
              >
                remove
              </button>
            </div>
          )}
          <div className="flex items-center gap-3">
            <label
              data-cursor="attach"
              className="cursor-pointer text-lg text-smoke hover:text-acid"
              title="Attach a file"
            >
              📎
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={onPickFile}
                className="hidden"
              />
            </label>
            <span className="text-acid">&gt;</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="ask shreyas anything…"
              className="flex-1 bg-transparent text-paper placeholder:text-smoke focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              data-cursor="send"
              className="border border-paper/30 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-paper hover:bg-acid hover:text-ink hover:border-acid transition-colors disabled:opacity-40"
            >
              Send
            </button>
          </div>
        </form>
      </div>
      {error && <p className="mt-3 font-mono text-xs text-blaze">{error}</p>}
    </section>
  );
}
