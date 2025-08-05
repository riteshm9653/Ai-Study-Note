import React, { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronUp,
  Brain,
  GitBranch,
  Zap,
  Shield,
  Users,
  FileText,
} from "lucide-react";

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const faqs = [
    {
      question:
        "How does AI-powered note organization work with my GitHub repositories?",
      answer:
        "Our AI analyzes your code structure, commit messages, and repository activity to automatically organize your notes by project context. It recognizes patterns like bug fixes, feature development, and documentation updates, then categorizes your notes accordingly. The AI also creates smart connections between notes and specific code files, branches, and pull requests.",
    },
    {
      question:
        "Can I sync notes with specific GitHub branches and pull requests?",
      answer:
        "Absolutely! You can attach notes directly to branches, commits, and pull requests. When you're reviewing code or working on a specific feature branch, the AI automatically surfaces relevant notes and previous discussions. This creates a complete development story that follows your code from concept to deployment.",
    },
    {
      question: "What makes your AI summarization different for developers?",
      answer:
        "Unlike generic summarization tools, our AI understands code context and developer workflows. It can summarize technical discussions while preserving code snippets, create actionable sprint reports, generate README content from your notes, and even suggest documentation improvements based on code changes and team discussions.",
    },
    {
      question: "How secure is my private repository data?",
      answer:
        "We implement enterprise-grade security with end-to-end encryption and zero-trust architecture. Your repository data is encrypted before transmission and we only access what you explicitly authorize through GitHub's OAuth. We're SOC 2 Type II certified and offer self-hosted solutions for maximum security control.",
    },
    {
      question:
        "Does the AI help with team collaboration and knowledge sharing?",
      answer:
        "Yes! The AI identifies knowledge gaps in your team, suggests relevant notes when teammates are working on similar issues, and can even moderate technical discussions. It creates shared knowledge bases from team notes and helps onboard new developers by surfacing relevant historical context and decisions.",
    },
    {
      question:
        "Can I integrate GitHub AI Notes with my existing development workflow?",
      answer:
        "Definitely! We integrate with GitHub Actions, popular IDEs, Slack, and other development tools. You can set up automated note generation from build logs, test results, and deployment events. The AI can also create notes from code reviews and automatically update documentation based on code changes.",
    },
    {
      question: "What's included in your pricing plans for development teams?",
      answer:
        "Our Free tier supports 3 repositories and basic AI features. Pro ($15/user/month) includes unlimited repos, advanced AI analysis, team collaboration, and GitHub Actions integration. Enterprise plans add SSO, advanced security, custom integrations, and dedicated support. Students and open-source projects get significant discounts.",
    },
    {
      question: "How does the AI learn and adapt to my coding patterns?",
      answer:
        "The AI analyzes your commit history, code structure, naming conventions, and note-taking patterns to create a personalized model. It learns your preferred documentation style, technical terminology, and project organization methods. This enables increasingly accurate suggestions and better auto-categorization over time, all while keeping your data private.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading FAQ...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated Background Code */}
      <div className="absolute inset-0 opacity-8">
        <div className="absolute top-20 left-10 text-blue-400 font-mono text-sm animate-pulse">
          <div>// AI-Powered Note Analysis</div>
          <div>const insights = await ai.analyzeNotes(repository);</div>
          <div>const suggestions = ai.generateTags(content);</div>
          <div>notes.syncWithGitHub().autoOrganize();</div>
        </div>
        <div className="absolute bottom-20 right-10 text-green-400 font-mono text-sm animate-pulse">
          <div>git add notes/meeting-2024.md</div>
          <div>git commit -m "AI-enhanced project notes"</div>
          <div>git push origin feature/smart-documentation</div>
        </div>
        <div className="absolute top-1/2 left-20 text-purple-400 font-mono text-sm animate-pulse">
          <div>// Intelligent Organization</div>
          <div>notes.autoClassify().linkToCode();</div>
          <div>ai.suggestConnections(currentBranch);</div>
        </div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-blue-500 bg-opacity-20 rounded-full px-6 py-3 mb-8">
              <Brain className="w-6 h-6 text-blue-400" />
              <span className="text-blue-300 font-semibold text-lg">
                Frequently Asked Questions
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              Everything About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                GitHub AI Notes
              </span>
            </h1>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Discover how intelligent note-taking transforms your development
              workflow with seamless GitHub integration and AI-powered
              organization
            </p>
          </div>

          {/* Main 2-Section Layout */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Section 1: Visual Features & Images */}
            <div className="space-y-8">
              {/* AI-Powered Features Card */}
              <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-all duration-500">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">
                    AI-Powered Intelligence
                  </h3>
                  <Brain className="w-10 h-10 animate-pulse" />
                </div>
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
                    <div className="text-3xl font-bold mb-2">98.7%</div>
                    <div className="text-blue-100">AI Accuracy</div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
                    <div className="text-3xl font-bold mb-2">&lt;0.5s</div>
                    <div className="text-blue-100">Sync Speed</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
                    <span className="text-lg">Smart Note Organization</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse"></div>
                    <span className="text-lg">Code Context Analysis</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-pink-300 rounded-full animate-pulse"></div>
                    <span className="text-lg">Automated Documentation</span>
                  </div>
                </div>
              </div>

              {/* GitHub Integration Visual */}
              <div className="bg-gray-800 bg-opacity-80 backdrop-blur-lg rounded-3xl p-8 border border-gray-600 shadow-2xl">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <svg
                      className="w-8 h-8 text-gray-900"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-2xl">
                      GitHub Integration
                    </h3>
                    <p className="text-gray-400 text-lg">
                      Seamless repository synchronization
                    </p>
                  </div>
                </div>

                {/* Integration Status Grid */}
                <div className="grid grid-cols-1 gap-4 mb-6">
                  <div className="flex items-center justify-between bg-gray-700 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                      <GitBranch className="w-6 h-6 text-green-400" />
                      <span className="text-white font-semibold">
                        Repository Sync
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400 font-medium">Active</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-gray-700 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                      <Zap className="w-6 h-6 text-blue-400" />
                      <span className="text-white font-semibold">
                        AI Processing
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                      <span className="text-blue-400 font-medium">
                        Real-time
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-gray-700 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                      <Users className="w-6 h-6 text-purple-400" />
                      <span className="text-white font-semibold">
                        Team Collaboration
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
                      <span className="text-purple-400 font-medium">
                        Connected
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mock Interface Preview */}
                <div className="bg-gray-900 rounded-xl p-4 border border-gray-600">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-400 text-sm ml-4">
                      github-ai-notes/dashboard
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-blue-400" />
                      <span className="text-gray-300 text-sm">
                        📝 Project meeting notes - AI organized
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <GitBranch className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300 text-sm">
                        🔗 Linked to feature/auth-system branch
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className="text-gray-300 text-sm">
                        🤖 AI suggested: Add API documentation
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security & Trust Card */}
              <div className="bg-gradient-to-br from-green-600 to-blue-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-all duration-500">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">Enterprise Security</h3>
                  <Shield className="w-10 h-10" />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">SOC 2</div>
                    <div className="text-green-100 text-sm">
                      Type II Certified
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">99.9%</div>
                    <div className="text-green-100 text-sm">Uptime SLA</div>
                  </div>
                </div>
                <p className="text-green-100 text-lg">
                  End-to-end encryption, zero-trust architecture, and
                  enterprise-grade compliance keep your development insights
                  secure.
                </p>
              </div>

              {/* Trust Indicators */}
              <div className="bg-gray-800 bg-opacity-60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h4 className="text-white font-semibold text-lg mb-4">
                  Trusted by 50,000+ Developers
                </h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-400">15M+</div>
                    <div className="text-gray-400 text-sm">Notes Created</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-400">
                      500+
                    </div>
                    <div className="text-gray-400 text-sm">Companies</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-400">
                      4.9★
                    </div>
                    <div className="text-gray-400 text-sm">User Rating</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: FAQ List */}
            <div className="space-y-6">
              <div className="text-center lg:text-left mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Common Questions
                </h2>
                <p className="text-gray-300 text-lg">
                  Get instant answers about our AI-powered development tools
                </p>
              </div>

              {faqs.map((faq, index) => (
                <div key={index} className="group">
                  <div className="bg-gray-800 bg-opacity-70 backdrop-blur-sm rounded-2xl border border-gray-700 shadow-xl hover:shadow-2xl hover:border-blue-500 transition-all duration-300">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full px-8 py-6 text-left flex items-start justify-between hover:bg-gray-700 hover:bg-opacity-30 transition-all duration-200 rounded-2xl"
                    >
                      <h3 className="text-white font-semibold text-lg pr-4 leading-relaxed group-hover:text-blue-300 transition-colors duration-200">
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0 mt-1">
                        {openFAQ === index ? (
                          <ChevronUp className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform duration-200" />
                        ) : (
                          <ChevronDown className="w-6 h-6 text-gray-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-200" />
                        )}
                      </div>
                    </button>

                    {openFAQ === index && (
                      <div className="px-8 pb-6 animate-fadeIn">
                        <div className="h-px bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-6 opacity-50"></div>
                        <p className="text-gray-300 leading-relaxed text-lg">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* CTA at bottom of FAQ section */}
              <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white text-center shadow-2xl mt-12">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-blue-100 mb-6 text-lg">
                  Join thousands of developers already using AI-powered
                  note-taking
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Start Free Trial
                  </button>
                  <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
                    View Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FAQ;
