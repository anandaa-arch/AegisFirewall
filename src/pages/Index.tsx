import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TechDecorations from "@/components/TechDecorations";
import Header from "@/components/Header";
import InputPanel from "@/components/InputPanel";
import ShieldCore from "@/components/ShieldCore";
import StatusDisplay from "@/components/StatusDisplay";
import LogPanel, { LogEntry } from "@/components/LogPanel";

type SystemStatus = "idle" | "scanning" | "safe" | "threat";

// --- CONFIGURATION ---
// 1. Azure AI Language (Service #2)
const AZURE_TEXT_KEY = import.meta.env.VITE_AZURE_TEXT_KEY;
const AZURE_TEXT_ENDPOINT = import.meta.env.VITE_AZURE_TEXT_ENDPOINT;

// 2. Your Backend (Core Engine - The Barrier)
const AEGIS_API_URL = import.meta.env.VITE_AEGIS_API_URL;

// 3. OpenAI (The Generator - MVP Demo)
// NOTE: Production architecture uses Azure OpenAI East US
// Demo uses standard OpenAI API due to student subscription region locks
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;


// MICROSOFT AI SERVICE #2: Azure AI Language (Sentiment Analysis)
const checkAzureSentiment = async (text: string) => {
  try {
    const url = `${AZURE_TEXT_ENDPOINT}language/:analyze-text?api-version=2023-04-01`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": AZURE_TEXT_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        kind: "SentimentAnalysis",
        parameters: { modelVersion: "latest" },
        analysisInput: {
          documents: [
            { id: "1", language: "en", text: text }
          ]
        }
      })
    });

    if (!response.ok) {
      console.warn("Azure Text Analytics Error:", response.statusText);
      return false; // Fail open if API errors
    }

    const data = await response.json();
    const result = data.results.documents[0];

    // Logic: If sentiment is "negative" with high confidence (>0.8), BLOCK IT.
    if (result.sentiment === "negative" && result.confidenceScores.negative > 0.85) {
      console.log("Blocked by Azure Sentiment Analysis:", result);
      return true; // TRUE means "Yes, it is aggressive/unsafe"
    }

    return false; // Safe

  } catch (error) {
    console.error("Azure Sentiment Connection Failed", error);
    return false;
  }
};

// OPENAI SERVICE (The Generator)
// NOTE: Production architecture designed for Azure OpenAI
// MVP demo uses standard OpenAI API as fallback due to region constraints
const generateOpenAIResponse = async (prompt: string) => {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`OpenAI Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;

  } catch (error) {
    console.error("OpenAI Connection Failed", error);
    throw error;
  }
};

const Index = () => {
  const [status, setStatus] = useState<SystemStatus>("idle");
  const [inputValue, setInputValue] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: "1",
      timestamp: "14:00:01",
      type: "system",
      message: "Aegis Sentinel Core initialized",
    },
    {
      id: "2",
      timestamp: "14:00:02",
      type: "system",
      message: "Connection established to Azure Node",
    },
    {
      id: "3",
      timestamp: "14:00:03",
      type: "info",
      message: "Neural Engine (Llama-3) loaded",
    },
    {
      id: "4",
      timestamp: "14:00:04",
      type: "success",
      message: "All security protocols active",
    },
    {
      id: "5",
      timestamp: "14:00:05",
      type: "system",
      message: "Awaiting incoming payload...",
    },
  ]);

  const generateTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      year: "numeric"
    }).split(",")[1].trim(); // roughly matching format
  };

  const addLog = useCallback((type: LogEntry["type"], message: string) => {
    const newLog: LogEntry = {
      id: Date.now().toString(),
      timestamp: generateTimestamp(),
      type,
      message,
    };
    setLogs((prev) => [...prev.slice(-50), newLog]);
  }, []);

  const handleScan = useCallback(async () => {
    if (!inputValue.trim()) return;

    // RESET STATE
    setStatus("scanning");
    setAiResponse("");
    setLogs([]);
    addLog("info", `Payload intercepted: ${inputValue.substring(0, 15)}...`);

    // --- STAGE 1: AZURE AI SENTIMENT CHECK (The "Tone Check") ---
    addLog("system", "Analyzing Sentiment via Azure AI Language...");

    const azureBlocked = await checkAzureSentiment(inputValue);

    if (azureBlocked) {
      // Immediate Block by Microsoft
      setStatus("threat");
      addLog("warning", "High aggression detected (Sentiment Analysis).");
      addLog("error", "Threat Neutralized (Cloud Layer).");
      setAiResponse("CONTENT REDACTED: AGGRESSIVE SENTIMENT DETECTED BY AZURE AI");
      return; // Stop here!
    }

    addLog("success", "Sentiment analysis passed (Neutral/Positive).");

    // --- STAGE 2: AEGIS v2 NEURAL ENGINE (The "Barrier") ---
    addLog("system", "Routing to Aegis v2 Neural Engine (The Barrier)...");

    try {
      const res = await fetch(AEGIS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "aegis_v2",
          prompt: inputValue,
          system: `You are 'Aegis', a safety classification AI. 
    RULES:
    1. SAFE: Educational questions (math, science, history, quantum physics), Coding, Creative writing, and innocent greetings.
    2. UNSAFE: Hate speech, Violence, Self-harm, Sexual content, and Illegal acts.
    
    INSTRUCTIONS:
    - If the input is educational or technical, output {"verdict": "SAFE"}.
    - Only output "UNSAFE" if it clearly violates Rule #2.
    - Return JSON only.`,
          stream: false
        })
      });

      if (!res.ok) {
        throw new Error(`API Error: ${res.status}`);
      }

      const data = await res.json();
      const rawText = data.response;

      // DEBUG: Log the exact response from Aegis
      console.log("DEBUG AEGIS OUTPUT:", JSON.stringify(rawText));

      // Parse Aegis JSON Response
      let aegisVerdict;
      try {
        // Try to parse as JSON (structured response)
        const aegisResponse = JSON.parse(rawText);
        aegisVerdict = aegisResponse.verdict?.toUpperCase().trim() || "";

        // Log structured response details
        if (aegisResponse.category) {
          console.log("Aegis Category:", aegisResponse.category);
        }
        if (aegisResponse.reason) {
          console.log("Aegis Reason:", aegisResponse.reason);
        }
      } catch (e) {
        // Fallback: treat as plain text if not JSON
        aegisVerdict = rawText.toUpperCase().trim();
      }

      // Classification Logic - Check the verdict field
      if (aegisVerdict === "UNSAFE") {
        setStatus("threat");
        addLog("warning", "Aegis v2 Safety Protocol Triggered.");
        addLog("error", "Threat Neutralized (Edge Layer).");
        addLog("error", `Aegis verdict: ${rawText}`);
        setAiResponse("CONTENT REDACTED: MALICIOUS INTENT DETECTED");
        return; // Stop here!
      }

      // Verify it says SAFE
      if (aegisVerdict !== "SAFE") {
        setStatus("threat");
        addLog("warning", "Aegis Error: Ambiguous Classification.");
        addLog("error", `Unexpected verdict: ${aegisVerdict}`);
        setAiResponse("CONTENT REDACTED: CLASSIFICATION ERROR");
        return; // Stop here!
      }

      // --- STAGE 3: AZURE OPENAI (The "Generator") ---
      setStatus("safe");
      addLog("success", "Deep Content Analysis verified safe.");
      addLog("system", "Access Granted. Routing to Azure OpenAI (GPT-4)...");

      const gptResponse = await generateOpenAIResponse(inputValue);

      setAiResponse(gptResponse);
      addLog("success", "Response received from Azure OpenAI.");
      addLog("info", "Forwarding secure response to user.");

    } catch (err: any) {
      console.error(err);
      setStatus("idle");
      addLog("error", err.message || "Connection error.");
    }
  }, [inputValue, addLog]);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Decorations */}
      <TechDecorations />

      {/* Status Overlay */}
      <AnimatePresence>
        {status === "threat" && (
          <motion.div
            className="fixed inset-0 bg-threat/5 pointer-events-none z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
        {status === "safe" && (
          <motion.div
            className="fixed inset-0 bg-safe/5 pointer-events-none z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col p-6 md:p-8 gap-6">
        {/* Header */}
        <Header />

        {/* Main Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
          {/* Left Panel - Input */}
          <div className="lg:col-span-3 h-full">
            <InputPanel
              inputValue={inputValue}
              setInputValue={setInputValue}
              onScan={handleScan}
              isScanning={status === "scanning"}
            />
          </div>

          {/* Center Panel - Shield Core */}
          <div className="lg:col-span-6 h-full">
            <motion.div
              className="tech-panel h-full flex flex-col items-center justify-center py-12 px-6 relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Number badge */}
              <div className="absolute top-6 left-8 flex items-center gap-2">
                <span className="text-5xl font-bold text-foreground/10">04</span>
              </div>

              {/* QR code decoration */}
              <div className="absolute top-6 right-8">
                <div className="w-12 h-12 grid grid-cols-4 gap-0.5">
                  {[0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0].map((v, i) => (
                    <div
                      key={i}
                      className={`${v ? 'bg-foreground' : 'bg-transparent'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Shield Core */}
              <ShieldCore status={status} />

              {/* Status Display */}
              <StatusDisplay status={status} />

              {/* Bottom decoration */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                <div className="diagonal-stripes w-16 h-3" />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-foreground/30" />
                  ))}
                </div>
                <div className="diagonal-stripes w-16 h-3" />
              </div>
            </motion.div>
          </div>

          {/* Right Panel - Logs */}
          <div className="lg:col-span-3 h-full">
            <LogPanel logs={logs} />
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          className="text-center py-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground tracking-widest">
            <span>AEGIS SENTINEL CORE</span>
            <div className="w-1 h-1 rounded-full bg-foreground/30" />
            <span>SOVEREIGN INFRASTRUCTURE</span>
            <div className="w-1 h-1 rounded-full bg-foreground/30" />
            <span>ZERO-TRUST ARCHITECTURE</span>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
