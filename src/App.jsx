import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white px-6 md:px-16 py-10">

      <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold">Prateek Parihar</h1>
        <p className="text-zinc-400 mt-4 text-lg">
          Full Stack Developer • GenAI • Backend Engineer
        </p>
      </motion.div>

      <section className="mb-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">About</h2>
        <p className="text-zinc-400">
          I build intelligent systems combining full-stack engineering with AI,
          including RAG pipelines and agentic workflows and can make Ai agents .
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {["FinSight", "MCP Ecosystem", "AI E-commerce", "SnapCircle"].map((title, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="text-zinc-400 text-sm mt-2">Project description here</p>
              <button onClick={() => window.open("https://github.com/pratteeekkkk?tab=repositories")}
                className="mt-4 border px-4 py-2 rounded-lg">View Project</button>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {["React", "Node.js", "TypeScript", "LangChain", "MongoDB", "langgraph", "nestjs", "mcp", "express.js", "javascript", "java"].map((s, i) => (
            <span key={i} className="px-3 py-1 bg-zinc-800 rounded-full">{s}</span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p className="text-zinc-400">prateekparihar311@gmail.com</p>
      </section>

    </div>
  );
}
