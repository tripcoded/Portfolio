"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Image from "next/image";
import { type FormEvent, useRef, useState } from "react";

type Message = {
  id: number;
  role: "bot" | "user";
  content: string;
};

const portfolio = {
  name: "Om Abhishek Tripathi",

  role:
    "B.Tech Information Technology student, software project builder, machine-learning enthusiast, and DSA learner.",

  summary:
    "Om Abhishek Tripathi is a B.Tech IT student focused on scalable web applications, full-stack/frontend development, machine learning, AI systems, Python, and algorithms. He has built projects including ARIA, Track My Bus, DealScout, EduGrow, StudyBuddy, and Theft Alert, and has contributed to open-source projects through GSSoC, ArduPilot, AOSSIE, and EWoC.",

  education: [
    "B.Tech in Information Technology at IET Gorakhpur, DDU University, 2024-2028.",
    "Class 12 Science, Senior Secondary Education, 2022-2023.",
    "Class 10, Secondary Education, 2020-2021.",
  ],

  skills: [
    "Python",
    "C",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Node.js",
    "FastAPI",
    "Flask",
    "MongoDB",
    "REST APIs",
    "WebSockets",
    "RAG",
    "LangChain",
    "ChromaDB",
    "LLM APIs",
    "Google Gemini API",
    "Groq",
    "Data Structures & Algorithms",
    "OOP",
    "Git",
    "GitHub",
    "Code Reviews",
    "Vercel",
  ],

  experience: [
    "Technical Coordinator at IET TechSphere, 2026-present, coordinating technical initiatives and student-led technical activities.",
    "Web Development Internship at InAmigos in May 2026, building a web platform prototype with React and Java.",
    "Open-source contributor in 2026 through GSSoC, ArduPilot, AOSSIE, and EWoC.",
    "Campus Ambassador for eDC IIT Delhi from December 2025 to February 2026.",
  ],

  projects: [
    {
      name: "ARIA - Personal AI Assistant",
      detail:
        "A personal AI assistant that stores knowledge, retrieves context from PDFs, YouTube videos, and GitHub repositories, and responds naturally.",
      tech: "Next.js, Python, LangChain, ChromaDB, Groq API",
      link: "https://aria-mypersonal-ai.vercel.app/",
    },

    {
      name: "Theft Alert Extension",
      detail:
        "A phishing and fraud detection extension with Gemini-powered AI analysis and FastAPI backend support.",
      tech: "Chromium V3, Python, Google Gemini, FastAPI",
      link: "https://github.com/tripcoded/Phishing-and-Fraud-Detection-Extension",
    },

    {
      name: "Track My Bus",
      detail:
        "A real-time bus tracking web app for live location monitoring and travel planning.",
      tech: "React, Node.js, MongoDB",
      link: "https://track-my-bus-teal.vercel.app",
    },

    {
      name: "DealScout",
      detail:
        "A product search and comparison platform with backend APIs for product search and price comparison.",
      tech: "Node.js, Express",
      link: "https://inquisitive-quokka-bc4bab.netlify.app/",
    },

    {
      name: "EduGrow",
      detail:
        "An interactive educational platform with dashboards and responsive frontend UI.",
      tech: "HTML, CSS, JavaScript",
      link: "https://edu-grow-zeta.vercel.app/",
    },

    {
      name: "StudyBuddy",
      detail:
        "A collaborative study platform where students can find study partners, share resources, and stay productive together.",
      tech: "Next.js, React, Node.js",
      link: "https://studybuddy-black-seven.vercel.app/",
    },
  ],

  contributions: [
    "8 merged pull requests across open-source work.",
    "AOSSIE Debate AI: resolved merge conflicts, restored syntax, and fixed build errors.",
    "ArduPilot Methodic Configurator: improved the workflow for adding multiple related parameters.",
    "Elite Coders AI-Powered Career Advice: added input validation and contextual error handling.",
  ],

  certificates: [
    "Machine Learning Training from Acmegrade.",
    "Artificial Intelligence from Samsung Innovation Campus.",
    "ECWoC 2026 Open Source Contributor from Elite Coders.",
    "Paranox 2.0 Hackathon Finalist from TechXNinjas.",
    "Elite Hack 1.0 Participant from Elite Coders.",
    "IBM Granite Models for Software Development.",
    "IBM SkillsBuild AI Strategy & Business Intelligence Internship from CSRBOX and AICTE.",
  ],

  contact:
    "Email: omabhishektripathi@gmail.com. GitHub: github.com/tripcoded. LinkedIn: linkedin.com/in/omabhishektripathi.",
};

const quickPrompts = [
  "Give me a summary",
  "What are Om's best projects?",
  "Tell me about his skills",
  "How can I contact him?",
];

function listItems(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

function createResponse(input: string) {
  const question = input.toLowerCase();

  // Summary / About
  if (
    question.includes("summary") ||
    question.includes("about") ||
    question.includes("introduce") ||
    question.includes("who")
  ) {
    return portfolio.summary;
  }

  // Best project
  if (
    question.includes("best project") ||
    question.includes("best projects") ||
    question.includes("strongest project") ||
    question.includes("main project") ||
    question.includes("top project")
  ) {
    return `I'd highlight ARIA — Personal AI Assistant. It combines Next.js, Python, LangChain, ChromaDB, and Groq API, with knowledge retrieval from PDFs, YouTube videos, and GitHub repositories.`;
  }

  // All projects
  if (
    question.includes("project") ||
    question.includes("work") ||
    question.includes("built") ||
    question.includes("portfolio")
  ) {
    return `Here are Om's featured projects:\n${portfolio.projects
      .map(
        (project) =>
          `- ${project.name}: ${project.detail} Tech: ${project.tech}.`
      )
      .join("\n")}`;
  }

  // ARIA
  if (question.includes("aria")) {
    return `ARIA is Om's personal AI assistant. It uses Next.js, Python, LangChain, ChromaDB, and Groq API, and can retrieve knowledge from PDFs, YouTube videos, and GitHub repositories.`;
  }

  // Theft Alert
  if (question.includes("theft alert")) {
    return `Theft Alert is a phishing and fraud detection browser extension using Google Gemini for AI analysis with a FastAPI backend.`;
  }

  // Track My Bus
  if (question.includes("track my bus")) {
    return `Track My Bus is a real-time bus tracking web application built with React, Node.js, and MongoDB.`;
  }

  // Skills
  if (
    question.includes("skill") ||
    question.includes("tech") ||
    question.includes("stack") ||
    question.includes("technology")
  ) {
    return `Om works with ${portfolio.skills.join(
      ", "
    )}. His strongest direction is web development plus AI/ML and RAG-based intelligent systems.`;
  }

  // Experience
  if (
    question.includes("experience") ||
    question.includes("intern") ||
    question.includes("role") ||
    question.includes("coordinator")
  ) {
    return `Om's experience includes:\n${listItems(portfolio.experience)}`;
  }

  // Education
  if (
    question.includes("education") ||
    question.includes("college") ||
    question.includes("degree") ||
    question.includes("b.tech")
  ) {
    return `Om's education:\n${listItems(portfolio.education)}`;
  }

  // Open source
  if (
    question.includes("open source") ||
    question.includes("github") ||
    question.includes("contribution") ||
    question.includes("pull request")
  ) {
    return `Om has active open-source experience:\n${listItems(
      portfolio.contributions
    )}`;
  }

  // Certificates
  if (
    question.includes("certificate") ||
    question.includes("certification") ||
    question.includes("award") ||
    question.includes("hackathon")
  ) {
    return `Certificates and recognitions:\n${listItems(
      portfolio.certificates
    )}`;
  }

  // Contact
  if (
    question.includes("contact") ||
    question.includes("email") ||
    question.includes("hire") ||
    question.includes("connect") ||
    question.includes("reach")
  ) {
    return portfolio.contact;
  }

  // Voice / deployment
  if (
    question.includes("voice") ||
    question.includes("speech") ||
    question.includes("heavy") ||
    question.includes("deploy")
  ) {
    return "Aria's voice replies use ElevenLabs through a lightweight Next.js server route. The ElevenLabs API key stays server-side, while the browser only receives the generated audio stream.";
  }

  return "I can answer questions about Om's summary, projects, skills, experience, education, certificates, open-source work, and contact details. Try asking for a short summary or his best projects.";
}

/**
 * Prepare text specifically for ElevenLabs.
 *
 * This removes things that don't sound good when spoken,
 * and fixes pronunciation of Om / ARIA.
 */
function cleanSpeechText(text: string) {
  return text
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/\bgithub\.com\/\S+/gi, "")
    .replace(/\blinkedin\.com\/\S+/gi, "")
    .replace(/\bOm Abhishek Tripathi\b/gi, "Ohm Abhishek Tripathi")
    .replace(/\bOm\b/gi, "Ohm")
    .replace(/\bARIA\b/gi, "Aria")
    .replace(/\bAPI\b/gi, "A P I")
    .replace(/\bAI\b/gi, "A I")
    .replace(/\bML\b/gi, "M L")
    .replace(/\bRAG\b/gi, "R A G")
    .replace(/\n-/g, ". ")
    .replace(/\n/g, ". ")
    .replace(/[*#`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1000);
}

export default function AriaBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [voiceReplies, setVoiceReplies] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "bot",
      content:
        "Hi, I'm Aria-Bot. Ask me about Om's portfolio, projects, skills, experience, education, certificates, or contact details.",
    },
  ]);

  /**
   * Stores the currently playing audio.
   *
   * This is the important part for preventing
   * multiple voices from playing simultaneously.
   */
  const audioRef = useRef<HTMLAudioElement | null>(null);

  /**
   * Every new voice request gets a new ID.
   *
   * If an older request finishes after a newer request,
   * the old request is ignored.
   */
  const speechRequestIdRef = useRef(0);

  /**
   * Stop whatever Aria is currently saying.
   */
  function stopCurrentVoice() {
    // Invalidate any pending/previous request
    speechRequestIdRef.current += 1;

    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    try {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    } catch {
      // Ignore cleanup errors
    }

    audioRef.current = null;
  }

  /**
   * Generate and play ElevenLabs voice.
   *
   * The browser calls our Next.js route using GET.
   *
   * /api/tts?text=...
   *
   * The Next.js route then calls ElevenLabs' streaming endpoint.
   */
  async function speakWithElevenLabs(text: string) {
  const speechText = cleanSpeechText(text);

  if (!speechText || !voiceReplies) {
    return;
  }

  // Stop previous voice before starting a new one
  stopCurrentVoice();

  // Create a unique ID for this request
  const requestId = speechRequestIdRef.current;

  // Keep audio outside the try block so catch can access it
  let audio: HTMLAudioElement | null = null;

  try {
    audio = new Audio(
      `/api/tts?text=${encodeURIComponent(speechText)}`
    );

    audioRef.current = audio;

    audio.preload = "auto";

    audio.onended = () => {
      if (speechRequestIdRef.current === requestId) {
        audioRef.current = null;
      }
    };

    audio.onerror = () => {
      if (speechRequestIdRef.current === requestId) {
        audioRef.current = null;
      }
    };

    // Start playback
    await audio.play();

    // Check if user stopped/replaced this voice
    if (speechRequestIdRef.current !== requestId) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();

      if (audioRef.current === audio) {
        audioRef.current = null;
      }
    }
  } catch (error) {
    console.error("Aria voice error:", error);

    if (audio && audioRef.current === audio) {
      audioRef.current = null;
    }
  }
}

  function addBotResponse(question: string) {
    const answer = createResponse(question);

    setMessages((current) => [
      ...current,
      {
        id: Date.now() + 1,
        role: "bot",
        content: answer,
      },
    ]);

    if (voiceReplies) {
      void speakWithElevenLabs(answer);
    }
  }

  function submitQuestion(question: string) {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) {
      return;
    }

    /**
     * If the user asks another question while Aria
     * is speaking, immediately stop the old answer.
     */
    stopCurrentVoice();

    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        role: "user",
        content: trimmedQuestion,
      },
    ]);

    setInput("");

    /**
     * No artificial 250ms delay.
     */
    addBotResponse(trimmedQuestion);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitQuestion(input);
  }

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.aside
            role="dialog"
            aria-modal="false"
            aria-labelledby="aria-bot-title"
            data-lenis-prevent
            className="fixed bottom-24 right-4 z-[60] flex h-[min(620px,calc(100vh-7rem))] w-[calc(100vw-2rem)] max-w-[410px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] shadow-2xl shadow-black/45 sm:right-6"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--surface)] px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[var(--accent)]/60 bg-[var(--surface-strong)]">
                  <Image
                    src="/Aria-bot.ico"
                    alt="Aria-Bot"
                    fill
                    sizes="44px"
                    className="object-cover"
                    priority={false}
                  />
                </div>

                <div className="min-w-0">
                  <h2
                    id="aria-bot-title"
                    className="flex items-center gap-2 text-base font-semibold text-[var(--foreground)]"
                  >
                    Aria-Bot
                    <Sparkles size={15} className="text-[var(--highlight)]" />
                  </h2>

                  <p className="truncate font-mono text-[11px] text-[var(--soft)]">
                    Welcome to Om&apos;s Portfolio!
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  stopCurrentVoice();
                  setIsOpen(false);
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
                aria-label="Close Aria-Bot"
              >
                <X size={17} />
              </button>
            </div>

            {/* Messages */}
            <div
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "bg-[var(--highlight)] font-medium text-[#17151a]"
                        : "border border-[var(--line)] bg-[var(--card-elevated)] text-[var(--foreground)]"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input area */}
            <div className="border-t border-[var(--line)] bg-[var(--surface)]/60 px-4 py-3">
              {/* Quick prompts */}
              <div className="aria-quick-prompts mb-3 flex gap-2 overflow-x-auto rounded-full pb-1">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => submitQuestion(prompt)}
                    className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--card-elevated)] px-3 py-1.5 text-xs text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Input form */}
              <form
                onSubmit={handleSubmit}
                className="flex items-end gap-2"
              >
                <div className="min-w-0 flex-1">
                  <label
                    className="sr-only"
                    htmlFor="aria-bot-input"
                  >
                    Ask Aria-Bot
                  </label>

                  <textarea
                    id="aria-bot-input"
                    value={input}
                    onChange={(event) =>
                      setInput(event.target.value)
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" &&
                        !event.shiftKey
                      ) {
                        event.preventDefault();
                        submitQuestion(input);
                      }
                    }}
                    rows={1}
                    className="max-h-28 min-h-11 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--card-elevated)] px-3 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--soft)] focus:border-[var(--accent)]"
                    placeholder="Ask about Om..."
                  />
                </div>

                {/* Send */}
                <button
                  type="submit"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--highlight)] text-[#17151a] transition hover:brightness-95"
                  aria-label="Send message"
                  title="Send"
                >
                  <Send size={18} />
                </button>
              </form>

              {/* Voice toggle */}
              <div className="mt-3 flex items-center">
                <button
                  type="button"
                  onClick={() => {
                    setVoiceReplies((current) => {
                      const nextValue = !current;

                      /**
                       * Turning voice OFF must immediately
                       * stop the currently playing audio.
                       */
                      if (!nextValue) {
                        stopCurrentVoice();
                      }

                      return nextValue;
                    });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card-elevated)] px-3 py-1.5 text-xs text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
                  aria-label={
                    voiceReplies
                      ? "Turn Aria voice off"
                      : "Turn Aria voice on"
                  }
                >
                  {voiceReplies ? (
                    <Volume2 size={14} />
                  ) : (
                    <VolumeX size={14} />
                  )}

                  {voiceReplies
                    ? "Aria voice on"
                    : "Aria voice off"}
                </button>
              </div>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      {/* Floating Aria button */}
      <button
        type="button"
        onClick={() => {
          if (isOpen) {
            stopCurrentVoice();
          }

          setIsOpen((current) => !current);
        }}
        className="fixed bottom-5 right-4 z-[61] flex h-16 w-16 items-center justify-center rounded-full border border-[var(--accent)]/80 bg-[var(--surface-strong)] shadow-2xl shadow-[rgba(183,148,246,0.22)] transition hover:-translate-y-1 hover:border-[var(--highlight)] hover:shadow-[0_14px_34px_rgba(183,148,246,0.34)] sm:right-6"
        aria-label={isOpen ? "Close Aria-Bot" : "Open Aria-Bot"}
      >
        <span className="absolute -inset-1 rounded-full border border-[var(--accent)]/30" />

        <span className="relative h-14 w-14 overflow-hidden rounded-full">
          <Image
            src="/Aria-bot.ico"
            alt=""
            fill
            sizes="56px"
            className="object-cover"
            priority={false}
          />
        </span>
      </button>

      {/* Contact shortcut */}
      <a
        href="#contact"
        className="fixed bottom-5 right-24 z-[60] hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card-elevated)] px-4 py-3 text-sm text-[var(--muted)] shadow-xl transition hover:border-[var(--accent)] hover:text-[var(--accent-bright)] md:flex"
      >
        Contact
        <ExternalLink size={14} />
      </a>
    </>
  );
}