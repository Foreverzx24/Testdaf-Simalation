/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Download, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Loader2,
  BookOpen,
  Headphones,
  FileText,
  Languages,
  Award,
  Sparkles,
  Shuffle,
  Compass,
  Sliders,
  HelpCircle
} from 'lucide-react';
import { generateHV1, generateHV2, generateHV3, generateAudios, evaluateAnswers } from './services/geminiService';
import { TestPart, TestPartType, SCORING_RULES } from './types';
import { AudioPlayer } from './components/AudioPlayer';
import { 
  Topic, 
  HV1_TOPICS, 
  HV2_TOPICS, 
  HV3_TOPICS, 
  getRandomTopic 
} from './services/topics';

export default function App() {
  const [step, setStep] = useState<'home' | 'loading' | 'testing' | 'result'>('home');
  const [selectedPart, setSelectedPart] = useState<1 | 2 | 3>(1);
  const [testPart, setTestPart] = useState<TestPart | null>(null);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState('');
  const [audioUrls, setAudioUrls] = useState<string[]>([]);
  const [evaluationResults, setEvaluationResults] = useState<boolean[]>([]);
  const [submitted, setSubmitted] = useState(false);

  // Advanced Theme states
  const [activePartTab, setActivePartTab] = useState<1 | 2 | 3>(1);
  const [themeMode, setThemeMode] = useState<'random' | 'select' | 'custom'>('random');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [customTopic, setCustomTopic] = useState<string>('');
  const [recentTopics, setRecentTopics] = useState<Record<number, string[]>>({
    1: [],
    2: [],
    3: []
  });

  // Load recently used topics and choices on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('recent_topics');
      if (stored) {
        setRecentTopics(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load historical topics:", e);
    }
  }, []);

  // Update selected topic ID on tab switch
  useEffect(() => {
    const topics = activePartTab === 1 ? HV1_TOPICS : activePartTab === 2 ? HV2_TOPICS : HV3_TOPICS;
    if (topics && topics.length > 0) {
      setSelectedTopicId(topics[0].id);
    }
  }, [activePartTab]);

  const startTest = async (partNum: 1 | 2 | 3) => {
    setSelectedPart(partNum);
    setStep('loading');
    setSubmitted(false);
    setIsGenerating(true);
    try {
      let part;
      let speakers;
      let topicText = '';
      let chosenTopicTitle = '';

      const topics = partNum === 1 ? HV1_TOPICS : partNum === 2 ? HV2_TOPICS : HV3_TOPICS;

      if (themeMode === 'custom') {
        const trimmedCustom = customTopic.trim();
        if (!trimmedCustom) {
          throw new Error("请先在自定义输入框中输入您想要生成的听力主线或主题！");
        }
        topicText = trimmedCustom;
        chosenTopicTitle = `自定义专题: ${trimmedCustom}`;
      } else if (themeMode === 'select') {
        const topicId = selectedTopicId || topics[0].id;
        const topicObj = topics.find(t => t.id === topicId) || topics[0];
        topicText = topicObj.contextPromptDe;
        chosenTopicTitle = `${topicObj.titleZh} (${topicObj.titleDe})`;
      } else {
        // 'random' mode
        const list = recentTopics[partNum] || [];
        const randomTopic = getRandomTopic(partNum, list);
        topicText = randomTopic.contextPromptDe;
        chosenTopicTitle = `${randomTopic.titleZh} (${randomTopic.titleDe})`;

        // Update recently used list
        const updatedList = [...list, randomTopic.id];
        if (updatedList.length > 6) {
          updatedList.shift(); // Keep only last 6 topics
        }
        const newRecent = { ...recentTopics, [partNum]: updatedList };
        setRecentTopics(newRecent);
        localStorage.setItem('recent_topics', JSON.stringify(newRecent));
      }

      if (partNum === 1) {
        part = await generateHV1(topicText);
        speakers = [{ name: 'Person A', voice: 'Puck' }, { name: 'Person B', voice: 'Kore' }];
      } else if (partNum === 2) {
        part = await generateHV2(topicText);
        speakers = [{ name: 'Interviewer', voice: 'Puck' }, { name: 'Experte', voice: 'Zephyr' }];
      } else {
        part = await generateHV3(topicText);
        speakers = [{ name: 'Sprecher', voice: 'Fenrir' }];
      }

      // Format custom generated title
      if (!part.title || part.title.toLowerCase().includes("title of the")) {
        part.title = chosenTopicTitle;
      } else {
        part.title = `${part.title} · ${chosenTopicTitle}`;
      }

      const audios = await generateAudios(part.transcript, speakers);
      setTestPart(part);
      setAudioUrls(audios);
      setUserAnswers(new Array(part.questions.length).fill(''));
      setStep('testing');
    } catch (error: any) {
      console.error("Generation failed:", error);
      const message = error?.message || "未知错误";
      alert(`生成听力材料失败: ${message}\n请检查网络连接或更换自定义主题重试。`);
      setStep('home');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = () => {
    if (!testPart) return;
    const results = evaluateAnswers(testPart, userAnswers);
    setEvaluationResults(results);
    const correctCount = results.filter(Boolean).length;
    setScore(correctCount);
    
    const rule = SCORING_RULES.find(r => correctCount >= r.min && correctCount <= r.max) || SCORING_RULES[0];
    setLevel(rule.level);
    
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const downloadAudio = () => {
    if (audioUrls.length > 0) {
      audioUrls.forEach((url, index) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = `TestDaF_HV${testPart?.id || 1}_${testPart?.title || 'Audio'}_Part${index + 1}.wav`;
        link.click();
      });
    }
  };

  const downloadTranscript = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Helper custom topic suggestions
  const suggestions = {
    1: ["关于在大学自习室遗失平板电脑的寻找对话", "谈论参加德福备考经验交流分享会", "如何向学校申请减免学期费"],
    2: ["采访德国环保署科学家关于风力发电对周边鸟类影响的研究", "专栏探究：在线微专业证书是否会取代传统大学学位", "德国脑科学协会关于老年人睡眠节律的研究"],
    3: ["大学科普演讲：基于超大质量黑洞的引力波干涉测量原理", "生物地质学家论述撒哈拉沙尘对亚马逊雨林土壤养分的输送机制", "语言学专题：德语名词复合词的演变与当代年轻人的极简缩写"]
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#141414] font-sans selection:bg-[#5A5A40] selection:text-white">
      <AnimatePresence mode="wait">
        {step === 'home' && (
          <motion.div 
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-5xl mx-auto px-6 py-12 flex flex-col items-center"
          >
            {/* Header section with cute elements */}
            <div className="flex flex-col items-center text-center mt-4 mb-10">
              <div className="w-16 h-16 bg-[#5A5A40] rounded-2xl flex items-center justify-center mb-6 shadow-xl relative overflow-hidden group">
                <div className="absolute inset-x-0 bottom-0 top-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Headphones className="text-white w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-serif italic mb-4 tracking-tight">德福听力模拟考试系统</h1>
              <p className="text-base text-[#5A5A40]/80 max-w-2xl leading-relaxed">
                专业的 TestDaF 听力智能生成与评测平台。结合最新 Gemini 3.5 模型与主题防重复机制，每次点击均可生成全新语汇的专业高仿真试卷。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-xs font-mono text-[#5A5A40]/60">
                <span className="px-2.5 py-1 bg-[#5A5A40]/5 rounded-md border border-[#5A5A40]/10">📚 已收录经典话题: 45 类</span>
                <span className="px-2.5 py-1 bg-[#5A5A40]/5 rounded-md border border-[#5A5A40]/10">🎯 考核题型: 简答题 & 判断题</span>
                <span className="px-2.5 py-1 bg-[#5A5A40]/5 rounded-md border border-[#5A5A40]/10">⚡ 智能回避算法: 已启用</span>
              </div>
            </div>

            {/* Test part selectors (Three big columns) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full mb-8">
              <button 
                onClick={() => setActivePartTab(1)}
                className={`flex flex-col items-start p-6 rounded-[24px] border text-left transition-all ${
                  activePartTab === 1 
                    ? 'bg-white border-[#5A5A40] shadow-md ring-1 ring-[#5A5A40]' 
                    : 'bg-white/60 border-[#5A5A40]/10 hover:border-[#5A5A40]/30 shadow-sm'
                }`}
              >
                <div className={`p-2.5 rounded-xl mb-3 flex items-center justify-center transition-colors ${
                  activePartTab === 1 ? 'bg-[#5A5A40] text-white' : 'bg-[#5A5A40]/10 text-[#5A5A40]'
                }`}>
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-xs font-mono text-[#5A5A40]/50 uppercase tracking-wider">Teil 1</span>
                  <span className="text-xs px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded font-sans font-medium">B2 / C1</span>
                </div>
                <h3 className="text-lg font-serif italic mb-1.5">第一部分 (HV1)</h3>
                <p className="text-xs text-[#5A5A40]/60 leading-relaxed">大学日常、学籍申请、生活手续类的双人德语讨论对话 (8道简答题)</p>
              </button>

              <button 
                onClick={() => setActivePartTab(2)}
                className={`flex flex-col items-start p-6 rounded-[24px] border text-left transition-all ${
                  activePartTab === 2 
                    ? 'bg-white border-[#5A5A40] shadow-md ring-1 ring-[#5A5A40]' 
                    : 'bg-white/60 border-[#5A5A40]/10 hover:border-[#5A5A40]/30 shadow-sm'
                }`}
              >
                <div className={`p-2.5 rounded-xl mb-3 flex items-center justify-center transition-colors ${
                  activePartTab === 2 ? 'bg-[#5A5A40] text-white' : 'bg-[#5A5A40]/10 text-[#5A5A40]'
                }`}>
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-xs font-mono text-[#5A5A40]/50 uppercase tracking-wider">Teil 2</span>
                  <span className="text-xs px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded font-sans font-medium">C1</span>
                </div>
                <h3 className="text-lg font-serif italic mb-1.5">第二部分 (HV2)</h3>
                <p className="text-xs text-[#5A5A40]/60 leading-relaxed">学术访谈形式。由主持人提问、教授或前沿领域专家深度释疑的对话 (10道判断题)</p>
              </button>

              <button 
                onClick={() => setActivePartTab(3)}
                className={`flex flex-col items-start p-6 rounded-[24px] border text-left transition-all ${
                  activePartTab === 3 
                    ? 'bg-white border-[#5A5A40] shadow-md ring-1 ring-[#5A5A40]' 
                    : 'bg-white/60 border-[#5A5A40]/10 hover:border-[#5A5A40]/30 shadow-sm'
                }`}
              >
                <div className={`p-2.5 rounded-xl mb-3 flex items-center justify-center transition-colors ${
                  activePartTab === 3 ? 'bg-[#5A5A40] text-white' : 'bg-[#5A5A40]/10 text-[#5A5A40]'
                }`}>
                  <Languages className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-xs font-mono text-[#5A5A40]/50 uppercase tracking-wider">Teil 3</span>
                  <span className="text-xs px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded font-sans font-medium">C1</span>
                </div>
                <h3 className="text-lg font-serif italic mb-1.5">第三部分 (HV3)</h3>
                <p className="text-xs text-[#5A5A40]/60 leading-relaxed">专业科研学术 lecture 报告或学术讲座。词汇学术性强，难度高 (7道简答题)</p>
              </button>
            </div>

            {/* Topic Customization Config Panel */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="w-full bg-white rounded-[32px] p-8 border border-[#5A5A40]/15 shadow-sm mb-10 flex flex-col md:flex-row gap-8"
            >
              {/* Left Column: Config Mode Choice */}
              <div className="md:w-1/3 flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <Sliders className="w-5 h-5 text-[#5A5A40]" />
                  <h3 className="font-serif italic font-medium text-lg">设置生成模式</h3>
                </div>
                <p className="text-xs text-[#5A5A40]/60 mb-3">为即将开始的听力测试选择主题设计。支持精细挑选或自由命题。</p>
                
                <button
                  type="button"
                  onClick={() => setThemeMode('random')}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all ${
                    themeMode === 'random' 
                      ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-sm' 
                      : 'bg-[#F5F5F0]/50 border-[#5A5A40]/10 hover:bg-[#F5F5F0]'
                  }`}
                >
                  <Shuffle className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm">🎲 智能防重随机模式</div>
                    <div className="text-[10px] opacity-70">自动排除最近做过的题目</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setThemeMode('select')}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all ${
                    themeMode === 'select' 
                      ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-sm' 
                      : 'bg-[#F5F5F0]/50 border-[#5A5A40]/10 hover:bg-[#F5F5F0]'
                  }`}
                >
                  <Compass className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm">📋 精选15大核心主题</div>
                    <div className="text-[10px] opacity-70">按需指派德福高频场景大纲</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setThemeMode('custom')}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all ${
                    themeMode === 'custom' 
                      ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-sm' 
                      : 'bg-[#F5F5F0]/50 border-[#5A5A40]/10 hover:bg-[#F5F5F0]'
                  }`}
                >
                  <Sparkles className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm">✍️ 专属个性化自命题</div>
                    <div className="text-[10px] opacity-70">用中文或德文定制专属微剧本</div>
                  </div>
                </button>
              </div>

              {/* Right Column: Dynamic Form depending on selection */}
              <div className="flex-1 border-t md:border-t-0 md:border-l border-[#5A5A40]/10 pt-6 md:pt-0 md:pl-8 flex flex-col justify-between">
                <div>
                  <AnimatePresence mode="wait">
                    {themeMode === 'random' && (
                      <motion.div
                        key="random-panel"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-4"
                      >
                        <h4 className="text-base font-medium flex items-center gap-2">
                          <span>🎲 智能防重随机模式已选择</span>
                          <span className="px-2 py-0.5 bg-green-100 text-green-800 text-[10px] rounded font-bold uppercase">Active</span>
                        </h4>
                        <p className="text-sm text-[#5A5A40]/70 leading-relaxed">
                          系统已经开启智能沙盒。我们将优先从未激活和未生成过的备选素材中（当前池共有 <b>15</b> 个专门为 <b>Teil {activePartTab}</b> 设计的德福仿真剧本，整套共 <b>45</b> 个）随机生成本卷。
                        </p>
                        <div className="p-4 bg-[#F5F5F0]/50 border border-[#5A5A40]/10 rounded-2xl text-xs space-y-2">
                          <p className="font-medium text-[#5A5A40]">最近做过的话题(防止重复):</p>
                          {recentTopics[activePartTab] && recentTopics[activePartTab].length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                              {recentTopics[activePartTab].map((id) => {
                                const list = activePartTab === 1 ? HV1_TOPICS : activePartTab === 2 ? HV2_TOPICS : HV3_TOPICS;
                                const t = list.find(x => x.id === id);
                                return (
                                  <span key={id} className="px-2 py-1 bg-white border border-[#5A5A40]/10 rounded text-[11px] text-[#5A5A40]/80">
                                    ✓ {t?.titleZh || id}
                                  </span>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="text-[#5A5A40]/50 italic">暂无记录，下一次生成将从15个话题中随机挑选任意空闲话题。</p>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {themeMode === 'select' && (
                      <motion.div
                        key="select-panel"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-4"
                      >
                        <h4 className="text-base font-medium">📋 请自由挑选 15 大真实德福命题场景</h4>
                        <div className="grid grid-cols-1 select-wrapper">
                          <select
                            value={selectedTopicId}
                            onChange={(e) => setSelectedTopicId(e.target.value)}
                            className="bg-[#F5F5F0] border border-[#5A5A40]/20 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#5A5A40] outline-none"
                          >
                            {(activePartTab === 1 ? HV1_TOPICS : activePartTab === 2 ? HV2_TOPICS : HV3_TOPICS).map((topic) => (
                              <option key={topic.id} value={topic.id}>
                                {topic.titleZh} 🌟 ({topic.titleDe})
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        {/* Selected Topic info preview card */}
                        {(() => {
                          const list = activePartTab === 1 ? HV1_TOPICS : activePartTab === 2 ? HV2_TOPICS : HV3_TOPICS;
                          const selected = list.find(t => t.id === selectedTopicId) || list[0];
                          if (!selected) return null;
                          return (
                            <motion.div 
                              layoutId="selected-topic-desc"
                              className="p-4 bg-[#F5F5F0]/50 border border-[#5A5A40]/10 rounded-2xl"
                            >
                              <div className="text-xs font-mono font-semibold text-[#5A5A40] rounded opacity-75 uppercase mb-1">
                                {selected.titleDe}
                              </div>
                              <p className="text-xs text-[#5A5A40]/80 leading-relaxed">
                                {selected.descriptionZh}
                              </p>
                            </motion.div>
                          );
                        })()}
                      </motion.div>
                    )}

                    {themeMode === 'custom' && (
                      <motion.div
                        key="custom-panel"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-3"
                      >
                        <h4 className="text-base font-medium flex items-center gap-2">
                          <span>✍️ 专属个性化自命题</span>
                          <span className="text-[10px] bg-[#5A5A40]/10 text-[#5A5A40] px-2 py-0.5 rounded font-mono">Any Text</span>
                        </h4>
                        <p className="text-xs text-[#5A5A40]/60">您可以在下方输入您感兴趣、或者薄弱的相关专业或故事场景（中文、英文、德文均可）。我们将以此为底本引导大模型构造考试文章。</p>
                        <textarea
                          placeholder="例如：输入“讨论关于在德国大学毕业后的双元制职业规划”或“教授学术报告：关于太阳能钙钛矿新型光电转换电池面临的量产环境污染威胁”"
                          value={customTopic}
                          onChange={(e) => setCustomTopic(e.target.value)}
                          className="w-full bg-[#F5F5F0] border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#5A5A40] outline-none h-24 resize-none transition-all placeholder:text-[#5A5A40]/40"
                        />
                        <div className="flex flex-wrap gap-1.5 items-center">
                          <span className="text-[10px] text-[#5A5A40]/50">启发灵感:</span>
                          {suggestions[activePartTab].map((sugg) => (
                            <button
                              key={sugg}
                              type="button"
                              onClick={() => setCustomTopic(sugg)}
                              className="text-[10px] bg-[#5A5A40]/5 hover:bg-[#5A5A40]/10 border border-[#5A5A40]/10 transition-colors px-2 py-1 rounded text-[#5A5A40]"
                            >
                              {sugg.length > 15 ? sugg.substring(0, 15) + '...' : sugg}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Big Trigger Generation Button */}
                <div className="mt-8 pt-4 border-t border-[#5A5A40]/10 flex items-center justify-between">
                  <div className="hidden sm:block text-xs text-[#5A5A40]/50 font-mono">
                    MODEL: gemini-3.5-flash
                  </div>
                  <button
                    onClick={() => startTest(activePartTab)}
                    className="w-full sm:w-auto px-8 py-3.5 bg-[#5A5A40] text-white rounded-full font-medium hover:bg-[#4A4A30] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg"
                  >
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    <span>生成 Teil {activePartTab} 并开始听力测试</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {step === 'loading' && (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#F5F5F0]/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center"
          >
            <Loader2 className="w-12 h-12 text-[#5A5A40] animate-spin mb-4" />
            <p className="text-[#5A5A40] font-medium animate-pulse">
              {isGenerating ? "正在为您生成德福听力材料与题目..." : "正在评分中..."}
            </p>
          </motion.div>
        )}

        {step === 'testing' && testPart && (
          <motion.div 
            key="testing"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl mx-auto px-6 py-12"
          >
            {submitted && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[32px] p-8 shadow-xl border border-[#5A5A40]/10 text-center mb-12"
              >
                <div className="flex flex-col md:flex-row items-center justify-around gap-8">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-[#5A5A40]/10 rounded-full flex items-center justify-center mb-4">
                      <Award className="w-8 h-8 text-[#5A5A40]" />
                    </div>
                    <h2 className="text-2xl font-serif italic mb-1">考试得分</h2>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-[#5A5A40]">{score}</span>
                      <span className="text-lg text-[#5A5A40]/40">/ {testPart.questions.length}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-[#5A5A40]/10 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-[#5A5A40]" />
                    </div>
                    <h2 className="text-2xl font-serif italic mb-1">德福等级</h2>
                    <div className="px-6 py-2 bg-[#5A5A40] text-white rounded-full text-lg font-bold">
                      {level}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 w-full md:w-auto">
                    <button 
                      onClick={() => setStep('home')}
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#5A5A40]/5 text-[#5A5A40] hover:bg-[#5A5A40]/10 transition-colors font-medium"
                    >
                      <RotateCcw className="w-4 h-4" />
                      重新开始
                    </button>
                    <div className="flex gap-2">
                      <button 
                        onClick={downloadAudio}
                        title="下载音频"
                        className="flex-1 flex items-center justify-center p-3 rounded-xl border border-[#5A5A40]/10 hover:bg-[#5A5A40]/5 transition-colors"
                      >
                        <Download className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => downloadTranscript(testPart?.transcript || '', 'Transcript_DE.txt')}
                        title="下载原文"
                        className="flex-1 flex items-center justify-center p-3 rounded-xl border border-[#5A5A40]/10 hover:bg-[#5A5A40]/5 transition-colors"
                      >
                        <FileText className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <header className="mb-12 border-b border-[#5A5A40]/10 pb-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#5A5A40] mb-2 font-mono">
                <span>Hörverstehen Teil {testPart.id}</span>
                <span className="opacity-30">•</span>
                <span>{testPart.questions.length} 题</span>
              </div>
              <h2 className="text-3xl font-serif italic">{testPart.title}</h2>
            </header>

            {/* Audio Player */}
            <div className="mb-12">
              <AudioPlayer 
                urls={audioUrls} 
                title={testPart.title} 
              />
            </div>

            {/* Questions */}
            <div className="space-y-8 mb-12">
              {testPart.questions.map((q, idx) => (
                <div 
                  key={q.id} 
                  className={`bg-white rounded-2xl p-6 shadow-sm border transition-all ${
                    submitted 
                      ? (evaluationResults[idx] ? 'border-emerald-200 bg-emerald-50/20' : 'border-red-200 bg-red-50/20') 
                      : 'border-[#5A5A40]/5'
                  }`}
                >
                  <div className="flex gap-4">
                    <span className="font-mono text-[#5A5A40]/30 text-xl font-bold">{idx + 1}</span>
                    <div className="flex-1">
                      <p className="text-lg mb-4 leading-relaxed">{q.text}</p>
                      
                      {testPart.type === TestPartType.SHORT_ANSWER ? (
                        <input 
                          type="text"
                          value={userAnswers[idx]}
                          disabled={submitted}
                          onChange={(e) => {
                            const newAnswers = [...userAnswers];
                            newAnswers[idx] = e.target.value;
                            setUserAnswers(newAnswers);
                          }}
                          placeholder="请输入德语答案..."
                          className={`w-full bg-[#F5F5F0] border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#5A5A40] transition-all outline-none ${
                            submitted ? 'opacity-70 cursor-not-allowed' : ''
                          }`}
                        />
                      ) : (
                        <div className="flex gap-4">
                          {['Richtig', 'Falsch'].map((option) => (
                            <button
                              key={option}
                              disabled={submitted}
                              onClick={() => {
                                const newAnswers = [...userAnswers];
                                newAnswers[idx] = option;
                                setUserAnswers(newAnswers);
                              }}
                              className={`px-6 py-2 rounded-full border transition-all ${
                                userAnswers[idx] === option 
                                  ? 'bg-[#5A5A40] text-white border-[#5A5A40]' 
                                  : 'border-[#5A5A40]/20 text-[#5A5A40] hover:border-[#5A5A40]'
                              } ${submitted && userAnswers[idx] !== option ? 'opacity-50' : ''}`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}

                      {submitted && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-6 pt-6 border-t border-[#5A5A40]/10"
                        >
                          <div className="flex items-center gap-2 mb-3">
                            {evaluationResults[idx] ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-500" />
                            )}
                            <span className={`font-medium ${evaluationResults[idx] ? 'text-emerald-700' : 'text-red-700'}`}>
                              {evaluationResults[idx] ? '正确' : '错误'}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-[#5A5A40]/40 block mb-1">您的答案:</span>
                              <span className={evaluationResults[idx] ? 'text-emerald-700' : 'text-red-700'}>
                                {userAnswers[idx] || "(未填写)"}
                              </span>
                            </div>
                            <div>
                              <span className="text-[#5A5A40]/40 block mb-1">参考答案:</span>
                              <span className="text-[#5A5A40] font-medium">{q.correctAnswer}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {!submitted && (
              <div className="flex justify-end">
                <button 
                  onClick={handleSubmit}
                  className="px-10 py-4 bg-[#5A5A40] text-white rounded-full font-medium hover:bg-[#4A4A30] transition-all shadow-lg flex items-center gap-2"
                >
                  提交并查看答案
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
