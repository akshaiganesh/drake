import React, { useState, useEffect } from 'react';
import { ArrowRight, BookOpen, X, ChevronLeft, ChevronRight, Sparkles, Server, Cpu, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CompanyGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [touchStartX, setTouchStartX] = useState(null);

  const storyPages = [
    {
      id: 'chapter-1',
      pageType: 'chapter',
      chapterNum: '01 / 04',
      roman: 'Chapter I',
      badge: 'CHAPTER 01',
      title: 'The Learning Loop',
      subtitle: 'How I approach learning technology.',
      imageSrc: `${import.meta.env.BASE_URL}books-covers/UI 04/Frame 2147239727test-img-2.png`,
      takeaway: 'Learn by building, not just by reading.',
      tools: ['Python', 'APIs', 'Linux', 'AI Agents', 'Automation'],
      content: [
        "I'm currently a 17-year-old 12th-grade student, but a lot of my learning happens outside the classroom.",
        "I usually don't learn something just because I want to memorize it. I learn because I want to BUILD something.",
        "I'll get an idea, start researching it, try to build it, break something, spend way too long figuring out why it broke, fix it, and somehow end up understanding something I didn't know before.",
        "My usual loop is:",
        "Idea ➔ Research ➔ Build ➔ Break ➔ Debug ➔ Understand ➔ Fix ➔ Repeat",
        "That's basically how I've been getting deeper into technology. I'm constantly finding new things to experiment with. One week it might be an AI model, another week it's a new coding agent, an automation workflow, Linux, an API, or some completely random technology I discovered.",
        "I'm still learning, and that's kind of the point. I don't want to pretend I've already figured everything out. I just want to keep building things and see where that takes me."
      ]
    },
    {
      id: 'chapter-2',
      pageType: 'chapter',
      chapterNum: '02 / 04',
      roman: 'Chapter II',
      badge: 'CHAPTER 02',
      title: 'Bots & Systemd',
      subtitle: 'My transition from experimenting with code to actually running things.',
      imageSrc: `${import.meta.env.BASE_URL}books-covers/UI 04/Frame 2147239728.png`,
      takeaway: 'Make it run. Make it useful. Then make it survive without me.',
      tools: ['Python', 'n8n', 'Systemd', 'Linux', 'Telegram', 'IG Bots'],
      content: [
        "At some point, building small scripts wasn't enough. I started getting interested in automation.",
        "I've built things using Python and n8n, connected APIs together, experimented with bots, and started making workflows that actually do things without me sitting there running commands manually.",
        "I've worked on things like an Instagram DM auto-reply bot and Telegram automation.",
        "Then I got deeper into Linux and systemd. Instead of \"run this Python script in a terminal\", I started thinking:",
        "\"How do I make this run as an actual service?\"",
        "That led me into background processes, systemd services, logs, restarting services, and keeping my projects alive in the background.",
        "I basically started turning little experiments into actual systems. This is where technology started feeling less like something I was studying and more like something I was actually operating."
      ]
    },
    {
      id: 'hermes-interlude',
      pageType: 'interlude',
      chapterNum: 'INTERLUDE 01',
      roman: 'Interlude I',
      badge: 'SPECIAL INTERLUDE • AI WORKFLOW',
      title: 'Hermes — My Daily Driver',
      subtitle: 'My go-to AI coding agent & continuous agent experimentation.',
      imageSrc: `${import.meta.env.BASE_URL}books-covers/UI 04/Frame 2147239727test-img.png`,
      takeaway: 'Keep experimenting with the tools that accelerate your building.',
      tools: ['Hermes', 'Ollama', 'AI Agents', 'Model APIs', 'CLI Workflows'],
      content: [
        "Hermes is one of the main AI coding/agent tools I use in my everyday workflow.",
        "I use it while building, debugging, experimenting, setting things up, and working through unfamiliar technologies.",
        "I'm also constantly trying different coding agents because I'm curious about how they work and how they compare.",
        "Honestly, I've tried a ridiculous number of coding agents partly because free quotas run out all the time!",
        "My workflow loop is basically:",
        "Quota runs out ➔ Try another agent ➔ Compare it ➔ Learn something new ➔ Find another agent ➔ Repeat",
        "Hermes is currently my daily driver, but I'm always experimenting with what's next."
      ]
    },
    {
      id: 'chapter-3',
      pageType: 'chapter',
      chapterNum: '03 / 04',
      roman: 'Chapter III',
      badge: 'CHAPTER 03',
      title: 'Deep Into AI/ML',
      subtitle: 'The rabbit hole I\'m currently going deepest into.',
      imageSrc: `${import.meta.env.BASE_URL}books-covers/UI 04/Frame 2147239727test-img.png`,
      takeaway: 'Don\'t just use AI. Understand it.',
      tools: ['Python', 'PyTorch', 'Transformers', 'CUDA', 'LLMs', 'Local AI', 'Ollama', 'Fine-tuning', 'LoRA', 'Datasets', 'AI agents', 'Model APIs'],
      content: [
        "AI is probably the biggest technology rabbit hole I've fallen into.",
        "I'm not interested in only using AI tools. I want to understand what is actually happening underneath them.",
        "I'm currently exploring things like: Python, PyTorch, Transformers, CUDA, LLMs, Local AI, Ollama, Fine-tuning, LoRA, Datasets, AI agents, and Model APIs.",
        "Fine-tuning and local AI especially interest me because I want to eventually understand how to take a model and actually experiment with it myself.",
        "I'm still early in this journey. There is a LOT I don't know yet. But that's what makes it interesting.",
        "Every time I learn one thing, it seems to open five more rabbit holes. And somehow I keep going down them."
      ]
    },
    {
      id: 'laptop-interlude',
      pageType: 'interlude',
      chapterNum: 'INTERLUDE 02',
      roman: 'Interlude II',
      badge: 'BEHIND THE SCENES • HARDWARE & INFRA',
      title: 'My Laptop — Old Omen, New Server',
      subtitle: 'Turning an HP Omen into a personal home server for background services.',
      imageSrc: `${import.meta.env.BASE_URL}books-covers/UI 04/Frame 2147239728.png`,
      takeaway: 'Learn servers and infrastructure by running your own hardware.',
      tools: ['HP Omen', 'Linux', 'Systemd', 'Python Services', 'Background Tasks', 'Self-Hosted'],
      content: [
        "My laptop isn't just my personal computer anymore. I've turned it into my own little server.",
        "It's an older HP Omen laptop, and instead of letting it sit around as an old machine, I've been using it to run my projects and services.",
        "I've worked with Linux, systemd, Python services, automation, bots, and background processes on it.",
        "So now the laptop is basically:",
        "old laptop ➔ personal server",
        "It's not some huge cloud infrastructure. It's literally my own machine running my own stuff. That's what makes it interesting to me.",
        "I'm learning about servers, services, deployment, processes, and Linux by actually running things myself."
      ]
    },
    {
      id: 'chapter-4',
      pageType: 'chapter',
      chapterNum: '04 / 04',
      roman: 'Chapter IV',
      badge: 'CHAPTER 04',
      title: 'Tech + Creativity',
      subtitle: 'The fact that I don\'t only care about code.',
      imageSrc: `${import.meta.env.BASE_URL}books-covers/UI 04/Frame 2147239727.png`,
      takeaway: 'Build things that work. Make them worth experiencing.',
      tools: ['Web Design', 'Aesthetics', 'Photography', 'Video Editing', 'Visual Media', 'UI/UX'],
      content: [
        "Technology isn't just about writing code for me. I also like creating things that look and feel good.",
        "I've experimented with websites, portfolio design, photography, video editing, visual content, social media, and different digital aesthetics.",
        "I like the intersection between technology and creativity.",
        "A website can work perfectly and still feel boring. A project can be technically interesting and still need a good way to communicate what it does.",
        "That's why I care about both sides. The engineering. And the experience.",
        "I'm interested in building things that actually feel like they belong on the internet today — not just things that technically function."
      ]
    },
    {
      id: 'epilogue',
      pageType: 'epilogue',
      chapterNum: 'EPILOGUE',
      roman: 'Epilogue',
      badge: 'STILL BUILDING',
      title: 'Still Building.',
      subtitle: 'The journey continues...',
      imageSrc: `${import.meta.env.BASE_URL}books-covers/UI 04/Frame 2147239727test-img-2.png`,
      takeaway: 'See you in the next chapter.',
      tools: ['Build', 'Break', 'Learn', 'Repeat'],
      content: [
        "I'm still a student.",
        "I'm still learning.",
        "I'm still breaking things.",
        "I'm still finding new rabbit holes.",
        "I don't really know exactly where this journey ends yet. And honestly, that's the fun part.",
        "For now:",
        "Build. Break. Learn. Repeat.",
        "See you in the next chapter."
      ]
    }
  ];

  // Map 4 main cards in section to specific page indices in book
  const cardGridMap = [
    { cardIndex: 0, pageIndex: 0, title: 'Chapter 1\nThe Learning Loop', subtitle: 'Idea ➔ Research ➔ Build ➔ Break ➔ Debug ➔ Understand ➔ Fix.', num: 'Chapter 1', roman: 'Chapter I', imageSrc: storyPages[0].imageSrc },
    { cardIndex: 1, pageIndex: 1, title: 'Chapter 2\nBots & Systemd', subtitle: 'Building IG auto-reply bots, n8n automation & Linux background services.', num: 'Chapter 2', roman: 'Chapter II', imageSrc: storyPages[1].imageSrc },
    { cardIndex: 2, pageIndex: 3, title: 'Chapter 3\nDeep Into AI/ML', subtitle: 'Moving beyond prompts: PyTorch, LoRA fine-tuning, Transformers & CUDA.', num: 'Chapter 3', roman: 'Chapter III', imageSrc: storyPages[3].imageSrc },
    { cardIndex: 3, pageIndex: 5, title: 'Chapter 4\nTech + Creativity', subtitle: 'Combining coding with web design, visual media, video editing & aesthetics.', num: 'Chapter 4', roman: 'Chapter IV', imageSrc: storyPages[5].imageSrc }
  ];

  // Disable background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToNextPage();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevPage();
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activePageIndex]);

  const openBookAt = (index) => {
    setDirection(index >= activePageIndex ? 1 : -1);
    setActivePageIndex(index);
    setIsOpen(true);
  };

  const goToNextPage = () => {
    if (activePageIndex < storyPages.length - 1) {
      setDirection(1);
      setActivePageIndex((prev) => prev + 1);
    }
  };

  const goToPrevPage = () => {
    if (activePageIndex > 0) {
      setDirection(-1);
      setActivePageIndex((prev) => prev - 1);
    }
  };

  // Touch Swipe handlers for mobile
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;

    if (diffX > 50) {
      goToNextPage(); // Swiped left -> next page
    } else if (diffX < -50) {
      goToPrevPage(); // Swiped right -> prev page
    }
    setTouchStartX(null);
  };

  const currentPage = storyPages[activePageIndex];

  // 3D Flip Variant definitions
  const flipVariants = {
    enter: (dir) => ({
      rotateY: dir > 0 ? 50 : -50,
      opacity: 0,
      scale: 0.96,
      transformOrigin: dir > 0 ? 'right center' : 'left center'
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transformOrigin: 'center center',
      transition: {
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    exit: (dir) => ({
      rotateY: dir > 0 ? -50 : 50,
      opacity: 0,
      scale: 0.96,
      transformOrigin: dir > 0 ? 'left center' : 'right center',
      transition: {
        duration: 0.35,
        ease: [0.7, 0, 0.84, 0]
      }
    })
  };

  return (
    <div id="curriculum" className="w-full bg-[#FBFBF8] py-24 border-b border-[#E8E7E6]">
      <div className="w-full max-w-[1200px] mx-auto px-6">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-departure uppercase tracking-[0.13px] text-[#202020]/50 block mb-2 font-semibold">
              MY JOURNEY & PLAYBOOK
            </span>
            <h2 className="text-3xl md:text-5xl font-neoris font-normal leading-tight text-[#202020]">
              How I Learn & Build
            </h2>
            <p className="mt-3 text-base font-inter font-[460] leading-[140%] tracking-[0.15px] text-[#202020]/60 max-w-[540px]">
              Four chapters capturing my approach to tech, hands-on experimentation, AI/ML exploration, and creative projects. Click any card to read the interactive storybook.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => openBookAt(0)}
              className="glass-pill-dark px-4 py-3 rounded-xl text-xs font-departure tracking-[0.13px] text-[#202020] hover:bg-black/10 transition-colors flex items-center gap-2"
            >
              <BookOpen size={16} />
              <span>Open Storybook</span>
            </button>

            <a href="#contact" className="cta-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-inter font-[460] tracking-[0.15px] shrink-0">
              <span>Connect & Chat</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* 4 Book Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cardGridMap.map((chap) => (
            <div
              key={chap.num}
              onClick={() => openBookAt(chap.pageIndex)}
              className="p-6 rounded-2xl bg-[#F5F5F2] border border-black/5 hover:border-black/20 hover:bg-white transition-all flex flex-col justify-between min-h-[340px] group shadow-xs cursor-pointer select-none"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-departure tracking-[0.13px] text-[#202020]/40 mb-3">
                  <span>{chap.num}</span>
                  <span>{chap.roman}</span>
                </div>

                {/* Book Cover Image */}
                <div className="w-full aspect-[4/5] mb-4 rounded-xl overflow-hidden bg-white border border-black/5 p-2 flex items-center justify-center shadow-xs">
                  <img
                    src={chap.imageSrc}
                    alt={chap.title}
                    className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="text-lg font-neoris font-normal text-[#202020] group-hover:text-black transition-colors whitespace-pre-line leading-tight">
                  {chap.title}
                </h3>
                <p className="text-xs font-inter font-[400] text-[#202020]/60 mt-2 leading-relaxed">
                  {chap.subtitle}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs font-departure font-medium text-[#202020] group-hover:translate-x-1 transition-transform">
                <span className="flex items-center gap-1.5">
                  <BookOpen size={13} className="text-[#202020]/60" />
                  Read Story
                </span>
                <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* INTERACTIVE 3D STORYBOOK MODAL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
            onClick={() => setIsOpen(false)}
          >
            {/* Modal Container */}
            <div
              className="relative w-full max-w-[1020px] max-h-[92vh] flex flex-col bg-[#FBFBF8] rounded-3xl border border-white/20 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Reader Header Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 bg-[#F5F5F2]/80 backdrop-blur-xs shrink-0">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#202020]" />
                  <span className="text-xs font-departure tracking-[0.13px] uppercase text-[#202020]/70 font-semibold">
                    Tech Journal & Storybook
                  </span>
                </div>

                {/* Chapter Selector Tabs (Scrollable on mobile) */}
                <div className="hidden md:flex items-center gap-1.5 overflow-x-auto py-1 px-2 bg-black/5 rounded-xl">
                  {storyPages.map((pg, i) => (
                    <button
                      key={pg.id}
                      onClick={() => {
                        setDirection(i >= activePageIndex ? 1 : -1);
                        setActivePageIndex(i);
                      }}
                      className={`px-3 py-1 text-[11px] font-departure tracking-[0.13px] rounded-lg transition-all ${
                        activePageIndex === i
                          ? 'bg-[#202020] text-[#FBFBF8] shadow-xs'
                          : 'text-[#202020]/60 hover:text-[#202020] hover:bg-black/5'
                      }`}
                    >
                      {pg.pageType === 'chapter' ? pg.chapterNum.split(' / ')[0] : pg.roman}
                    </button>
                  ))}
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 transition-colors flex items-center justify-center text-[#202020]"
                  title="Close Storybook (Esc)"
                >
                  <X size={18} />
                </button>
              </div>

              {/* 3D Perspective Book Body */}
              <div
                className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-10 relative flex flex-col justify-center"
                style={{ perspective: '1200px' }}
              >
                <AnimatePresence custom={direction} mode="wait">
                  <motion.div
                    key={currentPage.id}
                    custom={direction}
                    variants={flipVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full bg-white rounded-2xl border border-black/10 shadow-xl p-6 sm:p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 min-h-[460px]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Spine Gradient Accent */}
                    <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/10 via-black/5 to-transparent pointer-events-none hidden md:block" />

                    {/* Left Side: Artwork & Chapter Metadata */}
                    <div className="w-full md:w-5/12 flex flex-col justify-between shrink-0 border-b md:border-b-0 md:border-r border-black/10 pb-6 md:pb-0 md:pr-8">
                      <div>
                        {/* Badge & Number */}
                        <div className="flex items-center justify-between text-xs font-departure tracking-[0.13px] text-[#202020]/60 mb-4">
                          <span className="px-2.5 py-1 rounded-md bg-[#F5F5F2] font-semibold border border-black/5">
                            {currentPage.badge}
                          </span>
                          <span>{currentPage.roman}</span>
                        </div>

                        {/* Cover Image */}
                        <div className="w-full aspect-[4/3] sm:aspect-[4/3] md:aspect-[4/5] rounded-xl overflow-hidden bg-[#FBFBF8] border border-black/10 p-3 shadow-inner flex items-center justify-center mb-6">
                          <img
                            src={currentPage.imageSrc}
                            alt={currentPage.title}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        </div>
                      </div>

                      {/* Chapter Takeaway Box */}
                      {currentPage.takeaway && (
                        <div className="p-4 rounded-xl bg-[#F5F5F2] border border-black/5 text-xs font-inter font-[460] text-[#202020]/80">
                          <span className="text-[10px] font-departure tracking-[0.13px] uppercase text-[#202020]/40 block mb-1 font-bold">
                            Chapter Takeaway
                          </span>
                          "{currentPage.takeaway}"
                        </div>
                      )}
                    </div>

                    {/* Right Side: Narrative Story */}
                    <div className="w-full md:w-7/12 flex flex-col justify-between">
                      <div>
                        {/* Title & Subtitle */}
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-neoris font-normal text-[#202020] leading-tight mb-2">
                          {currentPage.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-inter font-[460] text-[#202020]/60 leading-relaxed mb-6">
                          {currentPage.subtitle}
                        </p>

                        {/* Story Paragraphs */}
                        <div className="space-y-4 text-xs sm:text-sm font-inter font-[400] text-[#202020]/85 leading-relaxed tracking-[0.15px]">
                          {currentPage.content.map((paragraph, idx) => {
                            // Format special process loops nicely
                            if (paragraph.includes('➔')) {
                              return (
                                <div
                                  key={idx}
                                  className="my-3 p-3 rounded-xl bg-[#F5F5F2] border border-black/10 font-departure text-xs text-[#202020] tracking-[0.13px] font-medium text-center"
                                >
                                  {paragraph}
                                </div>
                              );
                            }
                            return <p key={idx}>{paragraph}</p>;
                          })}
                        </div>
                      </div>

                      {/* Tools & Workflow Tag Chips */}
                      {currentPage.tools && currentPage.tools.length > 0 && (
                        <div className="mt-8 pt-4 border-t border-black/5">
                          <span className="text-[10px] font-departure tracking-[0.13px] uppercase text-[#202020]/40 block mb-2 font-bold">
                            Featured Technologies & Concepts
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {currentPage.tools.map((tool) => (
                              <span
                                key={tool}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-departure tracking-[0.13px] bg-[#F5F5F2] text-[#202020]/75 border border-black/5"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Reader Footer Controls */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-black/10 bg-[#F5F5F2]/80 backdrop-blur-xs shrink-0">
                <button
                  onClick={goToPrevPage}
                  disabled={activePageIndex === 0}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-departure tracking-[0.13px] transition-all ${
                    activePageIndex === 0
                      ? 'opacity-30 cursor-not-allowed text-[#202020]/40'
                      : 'bg-white hover:bg-black/5 text-[#202020] border border-black/10 shadow-xs'
                  }`}
                >
                  <ChevronLeft size={16} />
                  <span>Previous Chapter</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-medium text-[#202020]/60">
                    {activePageIndex + 1} of {storyPages.length}
                  </span>
                </div>

                <button
                  onClick={goToNextPage}
                  disabled={activePageIndex === storyPages.length - 1}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-departure tracking-[0.13px] transition-all ${
                    activePageIndex === storyPages.length - 1
                      ? 'opacity-30 cursor-not-allowed text-[#202020]/40'
                      : 'bg-[#202020] hover:bg-black text-[#FBFBF8] shadow-xs'
                  }`}
                >
                  <span>Next Chapter</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

