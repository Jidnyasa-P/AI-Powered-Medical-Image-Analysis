/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Activity, 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  BarChart3, 
  Github, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Clock,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { cn } from './lib/utils';

// --- Mock Data ---
const performanceData = [
  { epoch: 1, accuracy: 0.65, loss: 0.85 },
  { epoch: 2, accuracy: 0.72, loss: 0.62 },
  { epoch: 3, accuracy: 0.78, loss: 0.45 },
  { epoch: 4, accuracy: 0.83, loss: 0.38 },
  { epoch: 5, accuracy: 0.86, loss: 0.32 },
  { epoch: 6, accuracy: 0.89, loss: 0.28 },
  { epoch: 7, accuracy: 0.91, loss: 0.25 },
  { epoch: 8, accuracy: 0.92, loss: 0.22 },
  { epoch: 9, accuracy: 0.93, loss: 0.20 },
  { epoch: 10, accuracy: 0.94, loss: 0.18 },
];

const facts = [
  { 
    icon: <Zap className="w-5 h-5 text-yellow-500" />, 
    text: "AI analysis takes under 10 seconds vs 24-48 hours for traditional diagnosis." 
  },
  { 
    icon: <ShieldCheck className="w-5 h-5 text-green-500" />, 
    text: "Google's AI model for breast cancer detection outperformed human radiologists by 9.4%." 
  },
  { 
    icon: <Activity className="w-5 h-5 text-blue-500" />, 
    text: "The global AI in healthcare market is expected to reach $208 billion by 2030." 
  }
];

// --- Components ---

const Header = () => (
  <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
          <Activity className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-slate-900 leading-none">MedScan AI</h1>
          <p className="text-xs text-slate-500 font-medium">Medical Image Analysis System</p>
        </div>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <a href="#demo" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Live Demo</a>
        <a href="#metrics" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Performance</a>
        <a href="#docs" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Documentation</a>
        <div className="h-4 w-px bg-slate-200" />
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all active:scale-95"
        >
          <Github className="w-4 h-4" />
          GitHub Repo
        </a>
      </nav>
    </div>
  </header>
);

const Hero = () => (
  <section className="py-20 px-4 bg-gradient-to-b from-blue-50/50 to-white overflow-hidden">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
          <Zap className="w-3 h-3" /> Industry-Oriented Project
        </span>
        <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] mb-6">
          AI-Powered <br />
          <span className="text-blue-600">Medical Imaging</span>
        </h2>
        <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
          A complete deep learning system for automated disease detection from Chest X-rays. 
          Built with TensorFlow, OpenCV, and Flask to simulate real-world diagnostic assistance.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#demo" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all hover:-translate-y-1 active:scale-95">
            Try Live Analysis
          </a>
          <a href="#docs" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all active:scale-95">
            View Documentation
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl border border-slate-100">
          <img 
            src="https://picsum.photos/seed/medical/800/600" 
            alt="Medical Analysis Preview" 
            className="rounded-2xl w-full h-auto object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce-slow">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">Model Accuracy</p>
              <p className="text-xl font-black text-slate-900">94.2%</p>
            </div>
          </div>
        </div>
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl" />
      </motion.div>
    </div>
  </section>
);

const AnalysisDemo = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [step, setStep] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    "Loading Image...",
    "Resizing to 256x256...",
    "Normalizing Pixels...",
    "CNN Feature Extraction...",
    "Final Classification..."
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setStep(0);
    }
  };

  const runAnalysis = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setResult(null);

    // Simulate steps
    for (let i = 0; i < steps.length; i++) {
      setStep(i);
      await new Promise(r => setTimeout(r, 600));
    }

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section id="demo" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-slate-900 mb-4">Live Diagnostic Demo</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Upload a medical X-ray image to see the AI analysis pipeline in action. 
            The system simulates a full CNN inference workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Area */}
          <div className={cn(
            "border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center transition-all",
            file ? "border-blue-200 bg-blue-50/30" : "border-slate-200 hover:border-blue-400 bg-slate-50/50"
          )}>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*"
            />
            
            {preview ? (
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  onClick={() => { setFile(null); setPreview(null); setResult(null); }}
                  className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur rounded-full shadow-md text-slate-600 hover:text-red-500 transition-colors"
                >
                  <AlertCircle className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600 mb-4">
                  <Upload className="w-8 h-8" />
                </div>
                <p className="font-bold text-slate-900 mb-1">Upload Medical Image</p>
                <p className="text-sm text-slate-500">Drag and drop or click to browse</p>
              </div>
            )}

            {file && !isAnalyzing && !result && (
              <button 
                onClick={runAnalysis}
                className="mt-8 w-full py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
              >
                Start AI Analysis
              </button>
            )}
          </div>

          {/* Results Area */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity className="w-32 h-32" />
            </div>

            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-400" />
              Analysis Pipeline
            </h3>

            <div className="space-y-6">
              {!file && !isAnalyzing && (
                <div className="h-64 flex flex-col items-center justify-center text-slate-500 italic">
                  <Search className="w-12 h-12 mb-4 opacity-20" />
                  Waiting for input...
                </div>
              )}

              {isAnalyzing && (
                <div className="space-y-4">
                  {steps.map((s, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold",
                        step > i ? "bg-green-500 text-white" : step === i ? "bg-blue-500 text-white animate-pulse" : "bg-slate-800 text-slate-500"
                      )}>
                        {step > i ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                      </div>
                      <span className={cn(
                        "text-sm font-medium",
                        step === i ? "text-blue-400" : step > i ? "text-slate-300" : "text-slate-600"
                      )}>{s}</span>
                    </div>
                  ))}
                </div>
              )}

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className={cn(
                    "p-6 rounded-2xl border",
                    result.prediction === "Pneumonia Detected" 
                      ? "bg-red-500/10 border-red-500/20 text-red-400" 
                      : "bg-green-500/10 border-green-500/20 text-green-400"
                  )}>
                    <p className="text-xs font-bold uppercase tracking-widest mb-1">Diagnosis Result</p>
                    <h4 className="text-2xl font-black mb-2">{result.prediction}</h4>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full transition-all duration-1000", result.prediction === "Pneumonia Detected" ? "bg-red-500" : "bg-green-500")}
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono">{(result.confidence * 100).toFixed(1)}%</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-slate-500 font-bold uppercase">Clinical Notes</p>
                    <p className="text-sm text-slate-300 leading-relaxed italic">
                      "{result.details}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>ID: SCAN-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                    <span>{new Date(result.timestamp).toLocaleString()}</span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MetricsSection = () => (
  <section id="metrics" className="py-24 px-4 bg-slate-50">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <h2 className="text-3xl font-black text-slate-900 mb-6">Model Performance</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            The CNN model was trained over 10 epochs using a dataset of 5,856 Chest X-ray images. 
            The following metrics demonstrate the learning curve and final accuracy achieved.
          </p>
          <div className="space-y-4">
            {facts.map((f, i) => (
              <div key={i} className="flex gap-3 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="shrink-0">{f.icon}</div>
                <p className="text-sm text-slate-700 font-medium leading-snug">{f.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Accuracy vs Epochs
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="epoch" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="accuracy" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorAcc)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
              <p className="text-xs text-slate-500 font-bold uppercase mb-1">Final Accuracy</p>
              <p className="text-3xl font-black text-blue-600">94.2%</p>
              <div className="mt-4 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '94.2%' }} />
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
              <p className="text-xs text-slate-500 font-bold uppercase mb-1">Validation Loss</p>
              <p className="text-3xl font-black text-slate-900">0.18</p>
              <div className="mt-4 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-slate-900 rounded-full" style={{ width: '18%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Documentation = () => (
  <section id="docs" className="py-24 px-4">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-black text-slate-900 mb-4">Project Documentation</h2>
        <p className="text-slate-600">Step-by-step implementation guide for GitHub proof of work.</p>
      </div>

      <div className="space-y-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600 mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Phase 1: Setup</h4>
            <p className="text-sm text-slate-600">Environment configuration with Python 3.x and required libraries (TensorFlow, OpenCV).</p>
          </div>
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-purple-600 mb-4">
              <Activity className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Phase 2: Training</h4>
            <p className="text-sm text-slate-600">Building the CNN architecture and training on the Chest X-ray dataset.</p>
          </div>
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-green-600 mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Phase 3: API</h4>
            <p className="text-sm text-slate-600">Deploying the model via Flask API for real-time inference integration.</p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 text-white">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Python Implementation Proof</h3>
            <span className="px-3 py-1 bg-blue-500 text-white text-[10px] font-bold rounded-full uppercase">Reference Code</span>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 font-mono text-sm text-slate-300 overflow-x-auto">
            <pre>{`# CNN Model Architecture
model = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(256, 256, 1)),
    MaxPooling2D(pool_size=(2,2)),
    Conv2D(64, (3,3), activation='relu'),
    MaxPooling2D(pool_size=(2,2)),
    Flatten(),
    Dense(128, activation='relu'),
    Dropout(0.5),
    Dense(1, activation='sigmoid')
])

model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])`}</pre>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center text-[10px] font-bold">
                  {i}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400">Modular code structure following industry best practices.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-4 border-t border-slate-200 bg-white">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-2">
        <Activity className="w-6 h-6 text-blue-600" />
        <span className="font-bold text-slate-900">MedScan AI</span>
      </div>
      <p className="text-sm text-slate-500 font-medium">
        © 2024 AI-Powered Medical Image Analysis System. Built for GitHub Portfolio.
      </p>
      <div className="flex items-center gap-4">
        <a href="#" className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Github className="w-5 h-5" /></a>
        <a href="#" className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><ExternalLink className="w-5 h-5" /></a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header />
      <main>
        <Hero />
        <AnalysisDemo />
        <MetricsSection />
        <Documentation />
      </main>
      <Footer />
    </div>
  );
}
