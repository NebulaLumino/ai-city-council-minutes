"use client";

import { useState } from "react";

const ACCENT = "blue";

export default function CityCouncilMinutesGenerator() {
  const [form, setForm] = useState({
    meetingDate: "",
    attendees: "",
    agendaItems: "",
    motions: "",
    publicComments: "",
    votesTaken: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [
            {
              role: "user",
              content: `You are a professional municipal clerk. Generate comprehensive city council meeting documentation.\n\nMEETING DATE: ${form.meetingDate}\nATTENDEES: ${form.attendees}\nAGENDA ITEMS DISCUSSED: ${form.agendaItems}\nMOTIONS MADE: ${form.motions}\nPUBLIC COMMENTS RECEIVED: ${form.publicComments}\nVOTES TAKEN: ${form.votesTaken}\n\nGenerate the following clearly labeled sections:\n1. FORMAL MEETING MINUTES (professional municipal clerk format with call to order, roll call, approval of prior minutes, each agenda item with discussion summary, motions with results, announcements, adjournment)\n2. EXECUTIVE SUMMARY FOR PRESS/MEDIA (3-5 paragraph summary suitable for news release, includes key decisions and outcomes)\n3. ACTION ITEMS LIST (numbered list of concrete next steps with responsible parties where identifiable)\n4. NEXT STEPS & UPCOMING MEETINGS (follow-up items, scheduled future meetings, pending decisions)\n\nUse formal government/municipal language throughout.`,
            },
          ],
          max_tokens: 2500,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.choices?.[0]?.message?.content || "No output received.");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const accentStyles: Record<string, { border: string; bg: string; text: string; heading: string; gradient: string }> = {
    blue: { border: "border-blue-500", bg: "bg-blue-500/10", text: "text-blue-300", heading: "text-blue-400", gradient: "linear-gradient(to right, #2563eb, #1d4ed8)" },
    violet: { border: "border-violet-500", bg: "bg-violet-500/10", text: "text-violet-300", heading: "text-violet-400", gradient: "linear-gradient(to right, #7c3aed, #6d28d9)" },
    green: { border: "border-green-500", bg: "bg-green-500/10", text: "text-green-300", heading: "text-green-400", gradient: "linear-gradient(to right, #16a34a, #15803d)" },
    amber: { border: "border-amber-500", bg: "bg-amber-500/10", text: "text-amber-300", heading: "text-amber-400", gradient: "linear-gradient(to right, #d97706, #b45309)" },
    rose: { border: "border-rose-500", bg: "bg-rose-500/10", text: "text-rose-300", heading: "text-rose-400", gradient: "linear-gradient(to right, #e11d48, #be123c)" },
    teal: { border: "border-teal-500", bg: "bg-teal-500/10", text: "text-teal-300", heading: "text-teal-400", gradient: "linear-gradient(to right, #0d9488, #0f766e)" },
    cyan: { border: "border-cyan-500", bg: "bg-cyan-500/10", text: "text-cyan-300", heading: "text-cyan-400", gradient: "linear-gradient(to right, #0891b2, #0e7490)" },
    orange: { border: "border-orange-500", bg: "bg-orange-500/10", text: "text-orange-300", heading: "text-orange-400", gradient: "linear-gradient(to right, #ea580c, #c2410c)" },
    pink: { border: "border-pink-500", bg: "bg-pink-500/10", text: "text-pink-300", heading: "text-pink-400", gradient: "linear-gradient(to right, #db2777, #be185d)" },
  };

  const s = accentStyles[ACCENT];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${s.heading} mb-2`}>
            🏛️ AI City Council Meeting Minutes Generator
          </h1>
          <p className="text-gray-400">
            Generate formal meeting minutes, press summaries, and action items from city
            council meeting data — powered by DeepSeek.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Meeting Date</label>
              <input
                name="meetingDate"
                value={form.meetingDate}
                onChange={handleChange}
                placeholder="e.g., March 15, 2026"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Attendees (Council Members & Staff)</label>
            <textarea
              name="attendees"
              value={form.attendees}
              onChange={handleChange}
              placeholder="List council members present, absent, and key staff..."
              rows={3}
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Agenda Items Discussed</label>
            <textarea
              name="agendaItems"
              value={form.agendaItems}
              onChange={handleChange}
              placeholder="List each agenda item and key discussion points..."
              rows={4}
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Motions Made</label>
            <textarea
              name="motions"
              value={form.motions}
              onChange={handleChange}
              placeholder="List all motions, who made them, and any amendments..."
              rows={3}
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Public Comments Received</label>
            <textarea
              name="publicComments"
              value={form.publicComments}
              onChange={handleChange}
              placeholder="Summarize public comment themes, speakers, and topics..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Votes Taken</label>
            <textarea
              name="votesTaken"
              value={form.votesTaken}
              onChange={handleChange}
              placeholder="List each vote with item, result (pass/fail), and vote count..."
              rows={3}
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ background: loading ? "#374151" : s.gradient }}
            className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Generating..." : "Generate Meeting Documentation"}
          </button>

          {error && (
            <div className="border border-red-500 bg-red-500/10 text-red-300 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}
        </form>

        {output && (
          <div className={`border ${s.border} ${s.bg} rounded-xl p-6`}>
            <h2 className={`text-xl font-bold ${s.heading} mb-4`}>Generated Output</h2>
            <pre className="whitespace-pre-wrap text-gray-200 text-sm font-mono leading-relaxed">
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
