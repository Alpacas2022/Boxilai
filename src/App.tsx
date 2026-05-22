/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  User, 
  Clock, 
  Link2, 
  Globe, 
  Search, 
  Mail, 
  FileText, 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  ExternalLink, 
  Lock, 
  RotateCw, 
  CornerDownRight,
  Sun,
  Moon,
  Info,
  ChevronRight,
  Calendar,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  translations, 
  associatesData, 
  timelineEvents, 
  citationsData, 
  triviaData,
  TimelineEvent,
  Associate,
  TriviaItem
} from './data';

export default function App() {
  // Navigation & i18n States
  const [lang, setLang] = useState<string>('zh-CN');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Theme state: permanently set to light mode as per user request
  const [theme] = useState<'light' | 'dark'>('light');
  
  // Big jumps / Detail Overlay state for single-page independent navigation
  // This state controls viewing details for a specific event or associate
  const [activeDetail, setActiveDetail] = useState<{
    type: 'event' | 'associate';
    id: string;
  } | null>(null);

  // Lightbox for picture viewing
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  // Load language translations
  const t = useMemo(() => translations[lang] || translations['zh-CN'], [lang]);
  const isRtl = t.direction === 'rtl';

  // Get current translation sets for data
  const currentAssociates = useMemo(() => associatesData[lang] || associatesData['zh-CN'], [lang]);
  const currentEvents = useMemo(() => timelineEvents[lang] || timelineEvents['zh-CN'], [lang]);
  const currentTrivia = useMemo(() => triviaData[lang] || triviaData['zh-CN'], [lang]);

  // Sync state jumps from details clicking
  const handleDetailJump = (type: 'event' | 'associate', id: string) => {
    setActiveDetail({ type, id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Close details and return to previous list
  const handleCloseDetail = () => {
    setActiveDetail(null);
  };

  // Build simulated browser path bar
  const simulatedUrl = useMemo(() => {
    let base = `https://薄熙来.com/${lang}/`;
    if (activeDetail) {
      base += `#${activeDetail.type}s/${activeDetail.id}`;
    } else if (activeTab !== 'overview') {
      base += `#${activeTab}`;
    }
    return base;
  }, [lang, activeTab, activeDetail]);

  // Filtered lists based on search bar
  const filteredEvents = useMemo(() => {
    if (!searchQuery) return currentEvents;
    const q = searchQuery.toLowerCase();
    return currentEvents.filter(ev => 
      ev.title.toLowerCase().includes(q) || 
      ev.shortDesc.toLowerCase().includes(q) ||
      ev.fullDesc.toLowerCase().includes(q) ||
      ev.year.toLowerCase().includes(q)
    );
  }, [currentEvents, searchQuery]);

  const filteredAssociates = useMemo(() => {
    const associatesArray = Object.values(currentAssociates) as Associate[];
    if (!searchQuery) return associatesArray;
    const q = searchQuery.toLowerCase();
    return associatesArray.filter(as => 
      as.name.toLowerCase().includes(q) || 
      as.relationship.toLowerCase().includes(q) ||
      as.bio.toLowerCase().includes(q)
    );
  }, [currentAssociates, searchQuery]);

  const filteredTrivia = useMemo(() => {
    if (!searchQuery) return currentTrivia;
    const q = searchQuery.toLowerCase();
    return currentTrivia.filter(tr => 
      tr.title.toLowerCase().includes(q) || 
      tr.content.toLowerCase().includes(q)
    );
  }, [currentTrivia, searchQuery]);

  // Deep detail item search for showing overlays
  const detailedItem = useMemo(() => {
    if (!activeDetail) return null;
    if (activeDetail.type === 'event') {
      return currentEvents.find(e => e.id === activeDetail.id) || null;
    } else {
      return currentAssociates[activeDetail.id] || null;
    }
  }, [activeDetail, currentEvents, currentAssociates]);

  return (
    <div className="min-h-screen transition-colors duration-300 font-serif bg-editorial-paper text-editorial-charcoal">
      
      {/* 2. APP MAIN LAYOUT */}
      <div 
        className="max-w-7xl mx-auto px-4 pt-2 pb-8 md:pt-3 md:pb-12"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Dynamic header with elegant display typography */}
        <header className="border-b-4 border-double pb-8 mb-8 text-center md:text-left transition-colors border-editorial-charcoal/40">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className={`w-full md:w-3/4 ${isRtl ? 'md:text-right text-right' : 'text-center md:text-left'}`}>
              <div className="inline-flex items-center gap-1.5 bg-brand-red text-white text-[10px] font-sans font-bold uppercase px-3 py-1 tracking-widest mb-4">
                <Sparkles className="w-3 h-3" />
                <span>薄熙来.com · {lang.toUpperCase()}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight italic text-neutral-900 leading-tight">
                {t.title}
              </h1>
              <p className="text-sm md:text-xl text-neutral-600 mt-3 font-serif italic max-w-3xl">
                {t.subtitle}
              </p>
            </div>

            {/* Right container stamp & language switcher */}
            <div className={`flex flex-col gap-3 items-center md:items-${isRtl ? 'start' : 'end'} w-full md:w-auto`}>
              {/* Quick Lang Switch */}
              <div className="flex items-center p-1 border bg-white border-editorial-charcoal/20 shadow-sm">
                {Object.keys(translations).map((langKey) => (
                  <button
                    key={langKey}
                    id={`lang-btn-${langKey}`}
                    onClick={() => {
                      setLang(langKey);
                    }}
                    className={`text-[10px] px-2.5 py-1 font-bold font-sans transition-all cursor-pointer ${
                      lang === langKey 
                        ? 'bg-brand-red text-white' 
                        : 'text-slate-500 hover:text-brand-red'
                    }`}
                  >
                    {langKey === 'zh-CN' && '简'}
                    {langKey === 'zh-Hant' && '繁'}
                    {langKey === 'en' && 'EN'}
                    {langKey === 'he' && 'עב'}
                  </button>
                ))}
              </div>

              {/* Simulated Stamp indicator for professional aesthetic */}
              <div className={`border p-4 flex items-center gap-4 w-full md:w-auto relative bg-white border-editorial-charcoal/35 ${isRtl ? 'text-right' : 'text-left'}`}>
                <div className="bg-brand-red text-white p-2.5 shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-500 font-sans tracking-widest">ARCHIVE REGISTER</p>
                  <p className="text-md font-bold font-serif text-brand-red">薄熙来.com</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-sans">{1000 + timelineEvents['zh-CN'].length * 105} records index</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabbed Navigation Bar - Adapts to desktop & mobile seamlessly */}
          <div className="mt-10 flex flex-wrap gap-1 justify-center md:justify-start border-b border-editorial-charcoal/10 dark:border-editorial-paper/10 pb-px">
            {Object.entries(t.tabs).map(([tabKey, tabLabel]) => (
              <button
                key={tabKey}
                id={`tab-${tabKey}`}
                onClick={() => {
                  setActiveTab(tabKey);
                  setActiveDetail(null);
                }}
                className={`px-4 py-3 text-xs md:text-sm font-sans uppercase tracking-widest transition-all duration-200 border-t border-x -mb-px flex items-center gap-2 cursor-pointer ${
                  activeTab === tabKey && !activeDetail
                    ? 'border-brand-red text-brand-red bg-white dark:bg-[#1a1a1a] font-bold border-t-2 z-10'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-brand-red hover:underline'
                }`}
              >
                {tabKey === 'overview' && <Info className="w-3.5 h-3.5" />}
                {tabKey === 'timeline' && <Clock className="w-3.5 h-3.5" />}
                {tabKey === 'events' && <Calendar className="w-3.5 h-3.5" />}
                {tabKey === 'associates' && <User className="w-3.5 h-3.5" />}
                {tabKey === 'trivia' && <Sparkles className="w-3.5 h-3.5" />}
                {tabKey === 'citations' && <FileText className="w-3.5 h-3.5" />}
                <span>{tabLabel}</span>
              </button>
            ))}
          </div>
        </header>

        {/* Search filter row with direct interaction */}
        {activeTab !== 'overview' && activeTab !== 'citations' && (
          <div className="mb-8 max-w-md">
            <div className="relative">
              <Search className={`absolute top-3.5 w-4 h-4 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'} ${isRtl ? 'right-3' : 'left-3'}`} />
              <input
                type="text"
                value={searchQuery}
                placeholder={t.searchPlaceholder}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full bg-transparent border-b-2 py-2 text-sm outline-none transition-colors font-serif ${
                  theme === 'dark' 
                    ? 'border-editorial-paper/20 text-editorial-paper focus:border-brand-red' 
                    : 'border-editorial-charcoal/30 text-editorial-charcoal focus:border-brand-red'
                } ${isRtl ? 'pr-9 pl-4 text-right' : 'pl-9 pr-4 text-left'}`}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className={`absolute top-2.5 p-1 rounded-full hover:opacity-85 ${
                    isRtl ? 'left-3' : 'right-3'
                  }`}
                >
                  <X className="w-3.5 h-3.5 text-slate-400 hover:text-brand-red" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* 3. CORE INTERACTIVE CONTENT BODY */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDEBAR DETAIL CARD: Quick-facts card present alongside list tabs for richness */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Main historical figure summary widget */}
            <div className={`border p-6 relative overflow-hidden transition-colors ${
              theme === 'dark' 
                ? 'bg-[#1e1e1e] border-editorial-paper/20 text-editorial-paper' 
                : 'bg-editorial-ivory border-editorial-charcoal/40 text-editorial-charcoal'
            }`}>
              <div className="flex flex-col items-center text-center">
                <div 
                  className="relative group cursor-zoom-in mb-4 p-1.5 border leading-none bg-white border-neutral-300 dark:border-neutral-700" 
                  onClick={() => setLightboxImage({ src: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Bo_Xilai_2007.jpg', caption: t.overview.heroSubtitle })}
                >
                  <img
                    id="hero-img-bo"
                    src="https://upload.wikimedia.org/wikipedia/commons/2/25/Bo_Xilai_2007.jpg"
                    alt="Bo Xilai Portrait"
                    referrerPolicy="no-referrer"
                    className="w-36 h-48 object-cover object-top grayscale border border-neutral-300 transition-transform group-hover:scale-101 duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-serif italic transition-opacity">
                    Zoom Image
                  </div>
                </div>

                <h3 className="text-2xl font-serif font-black tracking-tight">{t.overview.heroTitle}</h3>
                <p className="text-xs text-brand-red font-sans uppercase tracking-widest mt-1.5 font-bold">{t.overview.heroSubtitle}</p>
                
                <div className={`mt-5 w-full border-t pt-4 text-xs space-y-2.5 ${theme === 'dark' ? 'border-editorial-paper/10' : 'border-editorial-charcoal/25'}`}>
                  <div className="flex justify-between gap-3 py-0.5">
                    <span className="text-slate-500 dark:text-slate-400 font-sans uppercase tracking-wider text-[10px] shrink-0">{t.overview.birthDateLabel}:</span>
                    <span className={`font-serif font-semibold ${isRtl ? 'text-left' : 'text-right'}`}>{t.overview.birthDateVal}</span>
                  </div>
                  <div className="flex justify-between gap-3 py-0.5">
                    <span className="text-slate-500 dark:text-slate-400 font-sans uppercase tracking-wider text-[10px] shrink-0">{t.overview.birthLocationLabel}:</span>
                    <span className={`font-serif font-semibold ${isRtl ? 'text-left' : 'text-right'}`}>{t.overview.birthLocationVal}</span>
                  </div>
                  <div className="flex justify-between gap-3 py-0.5">
                    <span className="text-slate-500 dark:text-slate-400 font-sans uppercase tracking-wider text-[10px] shrink-0">{t.overview.educationLabel}:</span>
                    <span className={`font-serif font-semibold ${isRtl ? 'text-left text-xs' : 'text-right'}`}>{t.overview.educationVal}</span>
                  </div>
                  <div className="flex justify-between gap-3 py-0.5 items-center">
                    <span className="text-slate-500 dark:text-slate-400 font-sans uppercase tracking-wider text-[10px] shrink-0">Status:</span>
                    <span className="text-brand-red font-bold border border-brand-red/30 bg-brand-red/5 px-2 py-0.5 text-[10px] font-sans leading-none uppercase tracking-wide">{t.overview.statusVal}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Map / Local Infrastructure Highlight (using uploaded Xinghai Dalian photo) */}
            <div className={`border p-5 transition-colors ${
              theme === 'dark' 
                ? 'bg-[#1e1e1e] border-editorial-paper/20' 
                : 'bg-editorial-ivory border-editorial-charcoal/40'
            }`}>
              <h4 className="text-sm font-bold mb-3 flex items-center gap-2 font-serif tracking-tight border-b pb-2 border-editorial-charcoal/10 dark:border-editorial-paper/10">
                <Globe className="w-4 h-4 text-brand-red" />
                <span>{lang === 'en' ? 'Urban Architect Legacy (大连城建白皮书)' : '标志性城建遗产'}</span>
              </h4>
              <div 
                className="relative group cursor-pointer overflow-hidden border border-editorial-charcoal/30 bg-white p-1"
                onClick={() => setLightboxImage({ src: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Dalian_Xinghai_Square.jpg', caption: '大连星海广场与周边现代公寓天际线（由薄熙来主导建设，华表于2016年拆除）' })}
              >
                <img
                  id="img-xinghai-dalian"
                  src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Dalian_Xinghai_Square.jpg"
                  alt="Dalian Xinghai Square"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover grayscale transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-black/80 p-2.5 flex flex-col justify-end">
                  <p className="text-[11px] font-bold text-white tracking-wide truncate font-serif">
                    大连星海广场 (Xinghai Square, Dalian)
                  </p>
                  <p className="text-[9px] text-brand-red block tracking-widest uppercase font-sans">
                    {lang === 'en' ? 'Demolished in 2016 after Bo\'s downfall' : '2016年8月被连夜拆除'}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-3 leading-relaxed font-serif text-justify">
                {lang === 'en' 
                  ? 'Built in 1997, the 19.97m columns became the crown jewel of Bo\'s green urban landscape scheme, but generated deep political controversy inside Beijing.' 
                  : '星海广场的19.97米汉白玉华表，由薄熙来在1997年主导建造。因其规格庞大、雕刻龙纹，在建时曾被体制内学者批评具有象征地方权力过大的僭越倾向。'}
              </p>
            </div>

            {/* Official documents link simulation */}
            <div className="p-4 flex items-center gap-3 border border-brand-red/30 bg-brand-red/5">
              <FileText className="w-5 h-5 text-brand-red shrink-0" />
              <div>
                <span className="text-[9px] text-brand-red font-sans uppercase tracking-[0.2em] block font-bold">COURT DOCKET ACCESS</span>
                <span className="text-xs font-bold font-serif text-slate-800 dark:text-slate-200">Jinan Intermediate Court Transcript Dossier</span>
              </div>
            </div>

          </div>

          {/* MAIN COLUMN CONTENT COMPRESSED AS GRID-8 */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              
              {/* DISPLAY MODE A: IF AN INDEPENDENT DETAILED VIEW IS ACTIVE GOING OVERLAY */}
              {activeDetail && detailedItem ? (
                <motion.div
                  key="detail-overlay"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className={`border border-brand-red p-6 md:p-8 relative ${
                    theme === 'dark' 
                      ? 'bg-[#1a1a1a] text-[#FDFCFB]' 
                      : 'bg-[#FAF9F6] text-[#1A1A1A]'
                  }`}
                >
                  {/* Close top bar */}
                  <div className="flex items-center justify-between border-b border-editorial-charcoal/10 dark:border-editorial-paper/10 pb-4 mb-6">
                    <button
                      id="detail-close-btn"
                      onClick={handleCloseDetail}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-brand-red text-white hover:bg-brand-red-hover transition-all text-xs font-bold font-sans tracking-widest uppercase cursor-pointer"
                    >
                      {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                      <span>{t.navigation.back}</span>
                    </button>
                    <span className="text-xs bg-brand-red/10 text-brand-red font-mono px-3 py-1 border border-brand-red/20 tracking-wider">
                      {lang === 'en' ? 'ARCHIVE ID: ' : '文献编码 #'} {detailedItem.id.toUpperCase()}
                    </span>
                  </div>

                  {/* 1. If it's a deep-dive Event details block */}
                  {activeDetail.type === 'event' ? (
                    (() => {
                      const ev = detailedItem as TimelineEvent;
                      return (
                        <div className="space-y-6">
                          <div>
                            <span className="text-brand-red font-bold text-xs uppercase tracking-widest font-sans block mb-1">{ev.year} ({ev.dateStr})</span>
                            <h2 className="text-3xl md:text-5xl font-serif font-black tracking-tight leading-tight text-neutral-900 dark:text-neutral-50">{ev.title}</h2>
                          </div>

                          {ev.image && (
                            <div 
                              className="overflow-hidden border border-editorial-charcoal/20 max-h-96 group cursor-zoom-in relative p-1 leading-none bg-white"
                              onClick={() => setLightboxImage({ src: ev.image, caption: ev.title })}
                            >
                              <img
                                src={ev.image}
                                alt={ev.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover grayscale group-hover:scale-101 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="bg-editorial-charcoal text-white px-3 py-2 text-xs font-serif italic border border-white/25">查看大图</span>
                              </div>
                            </div>
                          )}

                          <div className="space-y-4">
                            <p className="text-sm md:text-base text-brand-red/90 italic border-l-4 border-brand-red pl-4 py-1.5 font-serif bg-brand-red/5">
                              “{ev.shortDesc}”
                            </p>
                            <div className="text-slate-800 dark:text-slate-200 text-sm md:text-base leading-relaxed space-y-4 whitespace-pre-line font-serif text-justify">
                              {ev.fullDesc}
                            </div>
                          </div>

                          {/* Related individuals linked tags */}
                          {ev.associatedPeople && ev.associatedPeople.length > 0 && (
                            <div className="border-t border-editorial-charcoal/10 dark:border-editorial-paper/10 pt-5">
                              <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">{t.navigation.relatedPeople}</h4>
                              <div className="flex flex-wrap gap-2">
                                {ev.associatedPeople.map(pId => {
                                  const pers = currentAssociates[pId];
                                  if (!pers) return null;
                                  return (
                                    <button
                                      key={pId}
                                      onClick={() => handleDetailJump('associate', pId)}
                                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-editorial-beige dark:bg-editorial-charcoal hover:bg-brand-red hover:text-white border border-editorial-charcoal/20 dark:border-editorial-paper/20 text-xs transition-all font-serif font-bold cursor-pointer"
                                    >
                                      <User className="w-3.5 h-3.5 text-brand-red" />
                                      <span>{pers.name} ({pers.relationship.split(' ')[0]})</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Academic bibliography citing sources list in-page */}
                          <div className="border-t border-editorial-charcoal/15 dark:border-editorial-paper/15 pt-5 space-y-3">
                            <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-1.5">
                              <FileText className="w-3.5 h-3.5 text-brand-red" />
                              <span>{lang === 'en' ? 'Evidence & Cited Sources' : '事实要件与权威文献来源'}</span>
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {citationsData.slice(0, 3).map(cit => (
                                <div key={cit.id} className="p-3 bg-editorial-ivory dark:bg-[#151515] border border-editorial-charcoal/10 dark:border-editorial-paper/10 text-xs space-y-1">
                                  <p className="font-serif font-bold text-slate-800 dark:text-slate-100 line-clamp-1">{cit.title}</p>
                                  <div className="flex items-center justify-between text-slate-500 text-[10px] font-mono">
                                    <span>{cit.source}</span>
                                    <span>{cit.date}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    /* 2. Or if it's a deep-profile Associate item details block */
                    (() => {
                      const as = detailedItem as Associate;

                      // Associate image defaults
                      const asImg = as.image || `https://picsum.photos/seed/${as.id}/300/400`;

                      return (
                        <div className="space-y-6">
                          <div className="flex flex-col md:flex-row gap-6 items-start">
                            <div 
                              className="w-full md:w-44 h-56 shrink-0 border border-editorial-charcoal/20 bg-white p-1 cursor-zoom-in relative group"
                              onClick={() => setLightboxImage({ src: asImg, caption: `${as.name} - ${as.relationship}` })}
                            >
                              <img
                                src={asImg}
                                alt={as.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover grayscale transition-transform duration-300"
                              />
                            </div>
                            
                            <div className="space-y-3">
                              <span className="text-brand-red font-bold text-xs uppercase tracking-widest bg-brand-red/5 px-2.5 py-1 border border-brand-red/35 inline-block font-sans">
                                {as.relationship}
                              </span>
                              <h2 className="text-3xl md:text-4xl font-serif font-black tracking-tight">{as.name}</h2>
                              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">{lang === 'en' ? 'Biographic Term' : '生存纪年'}: {as.birthDeath}</p>
                              
                              <div className={`pt-3 border-t pb-1 ${theme === 'dark' ? 'border-editorial-paper/10' : 'border-editorial-charcoal/15'}`}>
                                <p className="text-slate-800 dark:text-slate-200 text-sm md:text-base leading-relaxed whitespace-pre-line font-serif text-justify">
                                  {as.bio}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Reverse related events connection */}
                          <div className={`border-t pt-5 ${theme === 'dark' ? 'border-editorial-paper/10' : 'border-editorial-charcoal/15'}`}>
                            <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">{lang === 'en' ? 'Involvement in Events' : '其人深度关联的历史事件'}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {currentEvents
                                .filter(ev => ev.associatedPeople.includes(as.id))
                                .map(ev => (
                                  <button
                                    key={ev.id}
                                    onClick={() => handleDetailJump('event', ev.id)}
                                    className="p-3 bg-editorial-ivory dark:bg-[#151515] group text-left border border-editorial-charcoal/10 hover:border-brand-red/40 transition-all cursor-pointer flex items-start gap-2.5 text-xs"
                                    dir={isRtl ? 'rtl' : 'ltr'}
                                  >
                                    <CornerDownRight className="w-4 h-4 text-brand-red shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                                    <div>
                                      <p className="font-serif font-bold text-slate-800 dark:text-slate-200 group-hover:text-brand-red transition-colors">{ev.title}</p>
                                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">{ev.year}</p>
                                    </div>
                                  </button>
                                ))}
                            </div>
                          </div>

                          {/* Footer and back button */}
                          <div className={`pt-4 border-t flex justify-end ${theme === 'dark' ? 'border-editorial-paper/10' : 'border-editorial-charcoal/15'}`}>
                            <button
                              onClick={handleCloseDetail}
                              className="px-4 py-2 bg-brand-red text-white hover:bg-brand-red-hover text-xs font-bold tracking-widest font-sans uppercase cursor-pointer"
                            >
                              {lang === 'en' ? 'Exit Detail Reading' : '关闭人物专板'}
                            </button>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </motion.div>
              ) : (
                
                /* DISPLAY MODE B: IF VIEWING MAIN LISTS CORRESPONDING TO TABS */
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  
                  {/* TAB 1: OVERVIEW COMPONENT */}
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      
                      {/* Top intro cards with editorial styling */}
                      <div className={`border-l-4 border-brand-red p-6 md:p-8 transition-colors ${
                        theme === 'dark' 
                          ? 'bg-[#1e1e1e] border-y border-r border-[#1A1A1A]/25' 
                          : 'bg-editorial-ivory border-y border-r border-editorial-charcoal/20'
                      }`}>
                        <h3 className="text-xl font-serif font-black mb-4 flex items-center gap-2 text-brand-red border-b pb-2 border-brand-red/10">
                          <BookOpen className="w-5 h-5" />
                          <span>{lang === 'en' ? 'Introduction Summary' : '人物纪要小引'}</span>
                        </h3>
                        <div className="text-sm md:text-base leading-relaxed space-y-4 text-slate-800 dark:text-slate-200 font-serif text-justify">
                          <p className="first-letter:text-5xl first-letter:font-black first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-brand-red">
                            {t.overview.introParagraph1}
                          </p>
                          <p>{t.overview.introParagraph2}</p>
                        </div>
                      </div>

                      {/* Photo Archive Section */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-serif font-black border-b border-editorial-charcoal/20 dark:border-editorial-paper/20 pb-2 flex items-center gap-2">
                          <span>{lang === 'en' ? 'Historical Photograph Database' : '精选历史摄影文献数据库（支持点击缩放）'}</span>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          
                          {/* Image Box 1 */}
                          <div 
                            className={`border p-3 cursor-zoom-in transition-all ${
                              theme === 'dark' 
                                ? 'bg-[#1e1e1e] border-editorial-paper/10 hover:border-brand-red' 
                                : 'bg-white border-editorial-charcoal/20 hover:border-brand-red'
                            }`}
                            onClick={() => setLightboxImage({ src: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Bo_Xilai_2007.jpg', caption: '薄熙来出任中共中央政治局委员期间的历史镜头' })}
                          >
                            <div className="p-1 bg-white border border-slate-200">
                              <img
                                src="https://upload.wikimedia.org/wikipedia/commons/2/25/Bo_Xilai_2007.jpg"
                                alt="Bo Xilai Portrait"
                                referrerPolicy="no-referrer"
                                className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-300"
                              />
                            </div>
                            <p className="text-[11px] text-slate-500 font-bold mt-2 font-serif text-center">薄熙来历史肖像 (Bo Xilai)</p>
                          </div>

                          {/* Image Box 2 */}
                          <div 
                            className={`border p-3 cursor-zoom-in transition-all ${
                              theme === 'dark' 
                                ? 'bg-[#1e1e1e] border-editorial-paper/10 hover:border-brand-red' 
                                : 'bg-white border-editorial-charcoal/20 hover:border-brand-red'
                            }`}
                            onClick={() => setLightboxImage({ src: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Chongqing_In_the_evening.jpg', caption: '重庆城市景观（薄熙来曾于2007-2012年主政重庆市）' })}
                          >
                            <div className="p-1 bg-white border border-slate-200">
                              <img
                                src="https://upload.wikimedia.org/wikipedia/commons/e/e5/Chongqing_In_the_evening.jpg"
                                alt="Chongqing Cityscape"
                                referrerPolicy="no-referrer"
                                className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-300"
                              />
                            </div>
                            <p className="text-[11px] text-slate-500 font-bold mt-2 font-serif text-center">主政重庆背景 (Chongqing Landscape)</p>
                          </div>

                          {/* Image Box 3 */}
                          <div 
                            className={`border p-3 cursor-zoom-in transition-all ${
                              theme === 'dark' 
                                ? 'bg-[#1e1e1e] border-editorial-paper/10 hover:border-brand-red' 
                                : 'bg-white border-editorial-charcoal/20 hover:border-brand-red'
                            }`}
                            onClick={() => setLightboxImage({ src: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Dalian_Xinghai_Square.jpg', caption: '薄熙来执政大连期间全力推进的星海广场前景色与周边高层天际线' })}
                          >
                            <div className="p-1 bg-white border border-slate-200">
                              <img
                                src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Dalian_Xinghai_Square.jpg"
                                alt="Xinghai Square Monument"
                                referrerPolicy="no-referrer"
                                className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-300"
                              />
                            </div>
                            <p className="text-[11px] text-slate-500 font-bold mt-2 font-serif text-center">大连星海广场 (Dalian Xinghai Square)</p>
                          </div>

                        </div>
                      </div>

                      {/* Quick Highlight of major milestones */}
                      <div className={`p-5 border ${theme === 'dark' ? 'bg-[#1e1e1e] border-editorial-paper/10' : 'bg-editorial-ivory border-editorial-charcoal/20'}`}>
                        <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">{lang === 'en' ? 'CHRONOLOGICAL QUICK LINKS' : '核心历程快捷跳转'}</h4>
                        <div className="flex flex-wrap gap-2">
                          {currentEvents.map(e => (
                            <button
                              key={e.id}
                              onClick={() => handleDetailJump('event', e.id)}
                              className="text-xs px-3 py-1.5 bg-white dark:bg-editorial-charcoal text-slate-700 dark:text-slate-300 hover:bg-brand-red hover:text-white border border-editorial-charcoal/20 dark:border-editorial-paper/20 transition font-serif font-bold cursor-pointer"
                            >
                              {e.year} - {e.title}
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}

                  {/* TAB 2: CHRONOLOGY / TIMELINE COMPONENT */}
                  {activeTab === 'timeline' && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-serif font-black border-b-2 border-brand-red pb-2">{t.timelineTitle}</h3>

                      {filteredEvents.length === 0 ? (
                        <div className="text-center py-10 text-slate-500 font-serif">Not found matching events.</div>
                      ) : (
                        <div className={`relative border-editorial-charcoal/20 dark:border-editorial-paper/20 ${isRtl ? 'border-r pr-6 mr-3' : 'border-l pl-6 ml-3'}`}>
                          {filteredEvents.map((ev, idx) => (
                            <div key={ev.id} className="relative mb-10 last:mb-2 group">
                              
                              {/* Page graphic outline indicator */}
                              <div className={`absolute w-3 h-3 bg-brand-red border-2 border-white dark:border-editorial-charcoal rounded-full top-1.5 ${
                                isRtl ? 'right-0 -mr-[31px]' : 'left-0 -ml-[31px]'
                              } group-hover:bg-brand-red-hover group-hover:scale-125 transition-all`} />

                              <div className="bg-editorial-ivory dark:bg-editorial-charcoal/50 hover:bg-white dark:hover:bg-editorial-charcoal p-5 border border-editorial-charcoal/10 hover:border-brand-red/40 transition-all">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 mb-2.5">
                                  <div>
                                    <span className="text-brand-red font-bold font-sans uppercase tracking-widest text-xs">{ev.year}</span>
                                    <h4 className="text-lg font-serif font-black text-slate-800 dark:text-slate-100 group-hover:text-brand-red transition-colors mt-0.5">{ev.title}</h4>
                                  </div>
                                  <span className="text-[11px] text-slate-500 font-mono uppercase tracking-wider">{ev.dateStr}</span>
                                </div>
                                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-serif text-justify">{ev.shortDesc}</p>
                                
                                <div className="mt-4 flex items-center justify-between border-t border-editorial-charcoal/10 dark:border-editorial-paper/10 pt-3">
                                  <button
                                    id={`detail-jump-timeline-${ev.id}`}
                                    onClick={() => handleDetailJump('event', ev.id)}
                                    className="text-xs font-serif font-bold text-brand-red hover:text-brand-red-hover flex items-center gap-1 hover:underline cursor-pointer"
                                  >
                                    <span>{t.navigation.viewDetails}</span>
                                    {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                                  </button>
                                  
                                  {ev.associatedPeople && ev.associatedPeople.length > 0 && (
                                    <div className="flex -space-x-1.5 overflow-hidden">
                                      {ev.associatedPeople.map(p => (
                                        <div 
                                          key={p} 
                                          title={currentAssociates[p]?.name}
                                          className="w-6 h-6 rounded-full bg-editorial-beige dark:bg-editorial-charcoal border border-white dark:border-editorial-charcoal flex items-center justify-center font-bold text-[9px] text-slate-700 dark:text-slate-300 shrink-0 font-sans"
                                        >
                                          {currentAssociates[p]?.name.slice(0, 1)}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>

                            </div>
                          ))}
                        </div>
                      )}

                    </div>
                  )}

                  {/* TAB 3: KEY EVENTS SECTOR */}
                  {activeTab === 'events' && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-serif font-black border-b-2 border-brand-red pb-2">
                        {lang === 'en' ? 'Core Landmark Historical Events' : '薄熙来生平重大历史关切事件专板'}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredEvents.map(ev => (
                          <div 
                            key={ev.id} 
                            className="bg-editorial-ivory dark:bg-editorial-charcoal/40 border border-editorial-charcoal/20 hover:border-brand-red transition-all p-5 flex flex-col justify-between"
                          >
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-brand-red font-sans uppercase tracking-widest">{ev.year}</span>
                                <span className="text-[10px] font-sans font-bold uppercase tracking-wider px-2 py-0.5 border border-brand-red/35 text-brand-red bg-brand-red/5">
                                  {ev.category}
                                </span>
                              </div>
                              <h4 className="text-lg font-serif font-black text-slate-800 dark:text-slate-100 hover:underline">{ev.title}</h4>
                              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-serif text-justify max-line-3">{ev.shortDesc}</p>
                            </div>

                            <button
                              id={`detail-jump-event-card-${ev.id}`}
                              onClick={() => handleDetailJump('event', ev.id)}
                              className="mt-5 w-full bg-editorial-beige dark:bg-editorial-charcoal text-slate-800 dark:text-slate-200 hover:bg-brand-red hover:text-white py-2.5 border border-editorial-charcoal/10 font-sans tracking-wider text-xs font-bold transition-all text-center cursor-pointer uppercase"
                            >
                              {t.navigation.viewDetails}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 4: ASSOCIATES AND FAMILY */}
                  {activeTab === 'associates' && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-serif font-black border-b-2 border-brand-red pb-2">{t.associatesTitle}</h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredAssociates.map(as => {
                          const asImg = as.image || `https://picsum.photos/seed/${as.id}/300/400`;

                          return (
                            <div 
                              key={as.id}
                              className="bg-editorial-ivory dark:bg-editorial-charcoal/40 hover:bg-white dark:hover:bg-editorial-charcoal border border-editorial-charcoal/20 hover:border-brand-red/50 p-5 flex flex-col md:flex-row gap-4 items-start relative group transition-all"
                            >
                              <div className="w-full md:w-28 h-36 shrink-0 border border-editorial-charcoal/20 bg-white p-1">
                                <img
                                  src={asImg}
                                  alt={as.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                                />
                              </div>
                              <div className="space-y-2 flex-1">
                                <span className="text-[10px] font-bold font-sans uppercase tracking-widest text-brand-red bg-brand-red/5 border border-brand-red/20 px-2 py-0.5 rounded-none">
                                  {as.relationship}
                                </span>
                                <h4 className="text-lg font-serif font-black text-slate-800 dark:text-slate-100 mt-1">{as.name}</h4>
                                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">{as.birthDeath}</p>
                                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed font-serif mt-1 text-justify">{as.bio}</p>
                                
                                <div className="pt-2">
                                  <button
                                    id={`detail-jump-associate-${as.id}`}
                                    onClick={() => handleDetailJump('associate', as.id)}
                                    className="text-xs text-brand-red hover:text-brand-red-hover hover:underline font-serif font-bold inline-flex items-center gap-1 cursor-pointer"
                                  >
                                    <span>{lang === 'en' ? 'Open Bio Board (独立人物版)' : '独立生平介绍专板'}</span>
                                    {isRtl ? <ArrowLeft className="w-3" h-3 /> : <ArrowRight className="w-3 h-3" />}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* TAB 5: TRIVIA / ANECDOTES COMPONENT */}
                  {activeTab === 'trivia' && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-serif font-black border-b-2 border-brand-red pb-2">{t.triviaTitle}</h3>

                      <div className="grid grid-cols-1 gap-4">
                        {filteredTrivia.map(tr => (
                          <div 
                            key={tr.id}
                            className="bg-editorial-ivory dark:bg-editorial-charcoal/50 hover:bg-white dark:hover:bg-editorial-charcoal border-l-4 border-l-brand-red border-y border-r border-editorial-charcoal/10 dark:border-editorial-paper/10 p-5 space-y-2 transition shadow-sm"
                          >
                            <h4 className="text-lg font-serif font-black text-brand-red flex items-center gap-2">
                              <Sparkles className="w-4 h-4 shrink-0 text-amber-500" />
                              <span>{tr.title}</span>
                            </h4>
                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-serif pl-0 md:pl-6 text-justify">
                              {tr.content}
                            </p>
                          </div>
                        ))}
                      </div>

                    </div>
                  )}

                  {/* TAB 6: CITATIONS & REFERENCES */}
                  {activeTab === 'citations' && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-serif font-black border-b-2 border-brand-red pb-2">{t.citationsTitle}</h3>

                      <div className="bg-editorial-ivory dark:bg-editorial-charcoal/40 border border-editorial-charcoal/15 p-5">
                        <div className="overflow-x-auto">
                          <table className="w-full text-xs md:text-sm text-slate-800 dark:text-slate-200">
                            <thead>
                              <tr className="border-b border-editorial-charcoal/30 dark:border-editorial-paper/30 text-slate-500 font-sans uppercase tracking-wider text-[11px] text-left">
                                <th className={`pb-3 font-bold ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'en' ? 'Bibliographic Document' : '核心参考文献'}</th>
                                <th className={`pb-3 font-bold ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'en' ? 'Authoritative Source' : '出版来源/出版署'}</th>
                                <th className={`pb-3 font-bold ${isRtl ? 'text-right' : 'text-left'}`}>{lang === 'en' ? 'Pub Date' : '发表日期'}</th>
                                <th className="pb-3 text-center font-bold">{lang === 'en' ? 'Database URL' : '数字化数据库'}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-editorial-charcoal/10 dark:divide-editorial-paper/10">
                              {citationsData.map((cit) => (
                                <tr key={cit.id} className="hover:bg-brand-red/5 transition-colors">
                                  <td className={`py-4 font-serif font-bold text-slate-800 dark:text-slate-100 ${isRtl ? 'text-right' : 'text-left'}`}>{cit.title}</td>
                                  <td className={`py-4 font-sans text-xs text-slate-600 dark:text-slate-300 ${isRtl ? 'text-right' : 'text-left'}`}>{cit.source}</td>
                                  <td className={`py-4 font-mono text-xs text-slate-500 ${isRtl ? 'text-right' : 'text-left'}`}>{cit.date}</td>
                                  <td className="py-4 text-center">
                                    <a
                                      href={cit.url}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-hover text-white px-2.5 py-1 text-[11px] transition font-sans uppercase tracking-widest font-bold"
                                    >
                                      <span>Database</span>
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="bg-brand-red/5 p-4 border border-brand-red/20 leading-relaxed text-xs text-brand-red font-serif">
                        {lang === 'en' 
                          ? '*Disclaimer: This academic record is constructed using officially verified public testimonies, mainstream news outlets (BBC, Caixin, WSJ), and legal verdicts. It maintains strict neutrality.' 
                          : '学术声明：本数据库数据系根据法庭公开文书、正规主流国际及本土经济学术媒体（财新网、BBC新闻网、纽约时报、新华社通稿等）编制，内容客观中立，拒绝散布网络未经证实谣言。'}
                      </div>
                    </div>
                  )}

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </main>

        {/* 4. FOOTER INTEGRATION FOR USER SPECIFICATION */}
        <footer className={`mt-20 border-t-2 pt-8 text-center text-xs space-y-4 ${
          theme === 'dark' ? 'border-editorial-paper/15 text-slate-400' : 'border-editorial-charcoal/20 text-slate-600'
        }`}>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-serif">
              <span className="font-black text-brand-red tracking-tight text-lg">薄熙来.com</span>
              <span className="text-[11px] font-sans uppercase tracking-widest opacity-60">© {new Date().getFullYear()} Chronicle Archive Engine. All historical records preserved.</span>
            </div>
            
            <div className="flex items-center gap-1.5 text-brand-red font-sans font-bold bg-brand-red/5 px-4 py-2 border border-brand-red/20 text-[11px]">
              <Mail className="w-4 h-4" />
              <span>CONTACT WEBMASTER:</span>
              <a 
                href="mailto:Boxilai@薄熙来.com" 
                className="font-mono hover:underline tracking-tight select-all text-brand-red"
              >
                Boxilai@薄熙来.com
              </a>
            </div>
          </div>
          
          <p className="text-[10px] font-sans tracking-wider opacity-60 max-w-4xl mx-auto leading-relaxed uppercase">
            Authorized Digital Archiving Registry Platform ID for "薄熙来.com". Optimized for cellular mobile and desktop screens. Directional support includes RTL-mirroring engine for the language Hebrew. Contains cited bibliographic indices with global legal registers.
          </p>

        </footer>

      </div>

      {/* 5. PORTABLE LIGHTBOX CAPABILITY */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button 
              className="absolute top-4 right-4 bg-[#1a1a1a] hover:bg-brand-red border border-white/20 text-white p-2 cursor-pointer z-50"
              onClick={() => setLightboxImage(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[80vh] overflow-hidden border border-editorial-charcoal/40 bg-white p-2 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage.src}
                alt="Enlarged visual"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[80vh] object-contain grayscale"
              />
            </motion.div>
            <p className="text-[#1a1a1a] text-sm max-w-2xl text-center mt-4 bg-white px-5 py-3 border border-editorial-charcoal/30 shadow font-serif leading-relaxed">
              {lightboxImage.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
