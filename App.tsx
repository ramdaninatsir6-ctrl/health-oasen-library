import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AboutContent,
  CategoryCode,
  ChatHistoryEntry,
  ChatMessage,
  CollaborationRequest,
  EnrichedDraft,
  EventItem,
  FeedbackItem,
  Flashcard,
  LibraryViewMode,
  PublicCollaboration,
  ReadHistoryItem,
  Submission,
  TabId,
  ToastMessage,
  VisitorAccessLog,
} from './types';
import { INITIAL_FLASHCARDS } from './data/flashcards';
import {
  DEFAULT_ABOUT_CONTENT,
  INITIAL_CHAT_MESSAGES,
  INITIAL_COLLABORATIONS,
  INITIAL_EVENTS,
  INITIAL_FEEDBACKS,
  INITIAL_SUBMISSIONS,
} from './data/defaults';
import { detectAnonymousDevice, getAnonymousSessionId } from './utils/device';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { HomeTab } from './components/HomeTab';
import { LibraryTab } from './components/LibraryTab';
import { EventsCollabTab } from './components/EventsCollabTab';
import { ContributeTab } from './components/ContributeTab';
import { AboutTab } from './components/AboutTab';
import { FeedbackModal } from './components/FeedbackModal';
import { PrivateHistoryModal } from './components/PrivateHistoryModal';
import { ToastContainer } from './components/Toast';

const STORAGE_KEYS = {
  flashcards: 'oasen_flashcards_v1',
  submissions: 'oasen_submissions_v1',
  feedbacks: 'oasen_feedbacks_v1',
  events: 'oasen_events_v1',
  collaborations: 'oasen_collaborations_v1',
  about: 'oasen_about_v1',
  viewMode: 'oasen_library_view_mode_v1',
  privateChatHistory: 'oasen_private_chat_history_v1',
  privateChatMessages: 'oasen_private_chat_messages_v1',
  privateReadHistory: 'oasen_private_read_history_v1',
  adminAccessLogs: 'oasen_admin_access_logs_v1',
};

const TAB_LABELS: Record<TabId, string> = {
  beranda: 'Beranda (Pengantar & Asisten AI)',
  pustaka: 'Pustaka Health OASEN',
  event: 'Event & Kolaborasi Multidisiplin',
  kontribusi: 'Kontribusi & Usulan Materi',
  tentang: 'Tentang Platform',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function makeFreshWelcomeMessages(): ChatMessage[] {
  return [
    {
      ...INITIAL_CHAT_MESSAGES[0],
      timestamp: new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
  ];
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('beranda');
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Mode tampilan Pustaka: 'text' (Versi Ringkas) vs 'visual' (Versi Lengkap Full Visual & Diagram)
  const [libraryViewMode, setLibraryViewMode] = useState<LibraryViewMode>(() => {
    const saved = loadFromStorage<string>(STORAGE_KEYS.viewMode, 'visual');
    return saved === 'text' ? 'text' : 'visual';
  });

  // State utama dengan persistensi localStorage
  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => {
    const loaded = loadFromStorage<Flashcard[]>(STORAGE_KEYS.flashcards, INITIAL_FLASHCARDS);
    return loaded.length > 0 ? loaded : INITIAL_FLASHCARDS;
  });

  // Bersihkan data contoh/dummy bawaan versi lama (Nadia Kusuma) bila masih tersisa di localStorage
  const [submissions, setSubmissions] = useState<Submission[]>(() => {
    const loaded = loadFromStorage<Submission[]>(STORAGE_KEYS.submissions, INITIAL_SUBMISSIONS);
    return loaded.filter(
      (s) =>
        s.id !== 'sub-seed-1' &&
        s.senderName !== 'Nadia Kusuma (Mahasiswa Gizi)'
    );
  });

  // Bersihkan data contoh/dummy bawaan versi lama (Dimas Pratama) bila masih tersisa di localStorage
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>(() => {
    const loaded = loadFromStorage<FeedbackItem[]>(STORAGE_KEYS.feedbacks, INITIAL_FEEDBACKS);
    return loaded.filter(
      (f) =>
        f.id !== 'fb-seed-1' &&
        f.senderName !== 'Dimas Pratama'
    );
  });

  const [events, setEvents] = useState<EventItem[]>(() =>
    loadFromStorage<EventItem[]>(STORAGE_KEYS.events, INITIAL_EVENTS)
  );

  const [collaborations, setCollaborations] = useState<CollaborationRequest[]>(() =>
    loadFromStorage<CollaborationRequest[]>(STORAGE_KEYS.collaborations, INITIAL_COLLABORATIONS)
  );

  const [aboutContent, setAboutContent] = useState<AboutContent>(() =>
    loadFromStorage<AboutContent>(STORAGE_KEYS.about, DEFAULT_ABOUT_CONTENT)
  );

  // Riwayat privat pengguna (100% lokal di perangkat browser pengguna)
  const [chatHistory, setChatHistory] = useState<ChatHistoryEntry[]>(() =>
    loadFromStorage<ChatHistoryEntry[]>(STORAGE_KEYS.privateChatHistory, [])
  );

  const [readHistory, setReadHistory] = useState<ReadHistoryItem[]>(() =>
    loadFromStorage<ReadHistoryItem[]>(STORAGE_KEYS.privateReadHistory, [])
  );

  // Log akses pengunjung real-time & anonim untuk Dasbor Admin (dimulai kosong tanpa dummy)
  const [accessLogs, setAccessLogs] = useState<VisitorAccessLog[]>(() =>
    loadFromStorage<VisitorAccessLog[]>(STORAGE_KEYS.adminAccessLogs, [])
  );

  // State percakapan aktif Asisten AI OASEN (tersimpan privat di localStorage browser)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const loaded = loadFromStorage<ChatMessage[]>(STORAGE_KEYS.privateChatMessages, []);
    return loaded.length > 0 ? loaded : makeFreshWelcomeMessages();
  });
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  // Toast notifikasi
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const lastLogRef = useRef<{ page: string; at: number } | null>(null);

  const notify = useCallback((type: ToastMessage['type'], text: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  // Pencatat log akses anonim real-time (dengan deduplikasi cepat agar StrictMode tidak menggandakan)
  const recordAccessLog = useCallback((page: string, pageType: 'tab' | 'materi') => {
    const now = Date.now();
    if (
      lastLogRef.current &&
      lastLogRef.current.page === page &&
      now - lastLogRef.current.at < 2000
    ) {
      return;
    }
    lastLogRef.current = { page, at: now };

    const { deviceType, deviceDetail } = detectAnonymousDevice();
    const entry: VisitorAccessLog = {
      id: `log-${now}-${Math.random().toString(36).slice(2, 6)}`,
      visitedAt: new Date(now).toISOString(),
      page,
      pageType,
      deviceType,
      deviceDetail,
      sessionId: getAnonymousSessionId(),
    };
    setAccessLogs((prev) => [entry, ...prev].slice(0, 200));
  }, []);

  // Catat kunjungan awal saat halaman dibuka pertama kali
  useEffect(() => {
    recordAccessLog(TAB_LABELS.beranda, 'tab');
  }, [recordAccessLog]);

  // Pulihkan sesi Admin jika cookie sesi server (/api/admin-auth) masih aktif
  useEffect(() => {
    let active = true;
    fetch('/api/admin-auth', { method: 'GET', credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { authenticated?: boolean } | null) => {
        if (active && data?.authenticated === true) {
          setIsAdmin(true);
        }
      })
      .catch(() => {
        // Diamkan bila dijalankan tanpa server /api (mis. preview statis / vite dev biasa)
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAdminLogout = useCallback(async () => {
    try {
      await fetch('/api/admin-auth', {
        method: 'DELETE',
        credentials: 'same-origin',
      });
    } catch {
      // Tetap kunci state UI walaupun request jaringan gagal
    } finally {
      setIsAdmin(false);
      notify('info', 'Mode Admin telah dikunci kembali.');
    }
  }, [notify]);

  // Sinkronisasi ke localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.flashcards, flashcards);
  }, [flashcards]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.submissions, submissions);
  }, [submissions]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.feedbacks, feedbacks);
  }, [feedbacks]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.events, events);
  }, [events]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.collaborations, collaborations);
  }, [collaborations]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.about, aboutContent);
  }, [aboutContent]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.viewMode, libraryViewMode);
  }, [libraryViewMode]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.privateChatHistory, chatHistory);
  }, [chatHistory]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.privateReadHistory, readHistory);
  }, [readHistory]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.privateChatMessages, chatMessages.slice(-40));
  }, [chatMessages]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.adminAccessLogs, accessLogs);
  }, [accessLogs]);

  const handleNavigate = (tab: TabId) => {
    const wasViewingCard = tab === 'pustaka' && activeTab === 'pustaka' && selectedCardId;
    if (wasViewingCard) {
      setSelectedCardId(null);
      recordAccessLog(TAB_LABELS.pustaka, 'tab');
    } else if (tab !== activeTab) {
      recordAccessLog(TAB_LABELS[tab], 'tab');
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCard = (id: string | null, preferredMode?: LibraryViewMode) => {
    const modeToUse = preferredMode ?? libraryViewMode;
    if (preferredMode && preferredMode !== libraryViewMode) {
      setLibraryViewMode(preferredMode);
    }
    setSelectedCardId(id);

    if (id) {
      const card = flashcards.find((c) => c.id === id);
      if (card) {
        const nowIso = new Date().toISOString();
        setReadHistory((prev) => [
          {
            cardId: card.id,
            code: card.code,
            title: card.title,
            category: card.category,
            viewMode: modeToUse,
            readAt: nowIso,
          },
          ...prev.filter((item) => item.cardId !== card.id),
        ].slice(0, 30));

        const modeTag = modeToUse === 'text' ? 'Teks Ringkas' : 'Full Visual';
        recordAccessLog(`[${card.code}] ${card.title} (${modeTag})`, 'materi');
      }
    }
  };

  const handleChangeViewMode = (mode: LibraryViewMode) => {
    setLibraryViewMode(mode);
    if (selectedCardId) {
      const card = flashcards.find((c) => c.id === selectedCardId);
      if (card) {
        setReadHistory((prev) =>
          prev.map((item) =>
            item.cardId === card.id
              ? { ...item, viewMode: mode, readAt: new Date().toISOString() }
              : item
          )
        );
      }
    }
  };

  const handleOpenCardFromHistory = (cardId: string, mode: LibraryViewMode) => {
    const exists = flashcards.some((c) => c.id === cardId);
    if (!exists) {
      notify('error', 'Materi ini sudah tidak tersedia di Pustaka.');
      return;
    }
    setActiveTab('pustaka');
    handleSelectCard(cardId, mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordChatPair = useCallback((question: string, answer: string) => {
    const entry: ChatHistoryEntry = {
      id: `ch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      question,
      answer,
      timestamp: new Date().toISOString(),
    };
    setChatHistory((prev) => [entry, ...prev].slice(0, 50));
  }, []);

  const handleDeleteChatHistoryItem = (id: string) => {
    setChatHistory((prev) => prev.filter((c) => c.id !== id));
    notify('info', 'Satu item riwayat tanya jawab dihapus.');
  };

  const handleDeleteReadHistoryItem = (cardId: string) => {
    setReadHistory((prev) => prev.filter((r) => r.cardId !== cardId));
    notify('info', 'Satu item riwayat bacaan dihapus.');
  };

  const handleClearPrivateHistory = (scope: 'chat' | 'read' | 'all') => {
    if (scope === 'chat' || scope === 'all') {
      setChatHistory([]);
      setChatMessages(makeFreshWelcomeMessages());
    }
    if (scope === 'read' || scope === 'all') {
      setReadHistory([]);
    }
    notify(
      'info',
      scope === 'all'
        ? 'Seluruh riwayat privat Anda telah dihapus dari perangkat ini.'
        : scope === 'chat'
        ? 'Riwayat tanya jawab AI Anda telah dihapus.'
        : 'Riwayat bacaan Pustaka Anda telah dihapus.'
    );
  };

  const handleAskAI = (prompt: string) => {
    setQueuedPrompt(prompt);
    if (activeTab !== 'beranda') {
      recordAccessLog(TAB_LABELS.beranda, 'tab');
      setActiveTab('beranda');
    }
  };

  const handleResetChat = () => {
    setChatMessages(makeFreshWelcomeMessages());
    notify('info', 'Percakapan baru dimulai. Obrolan sebelumnya tetap tersimpan di Riwayat Saya.');
  };

  // Handler Kontribusi Publik
  const handleAddSubmission = (payload: {
    senderName: string;
    category: CategoryCode;
    title: string;
    description: string;
    imageUrl?: string;
  }) => {
    const newSub: Submission = {
      id: `sub-${Date.now()}`,
      senderName: payload.senderName,
      category: payload.category,
      title: payload.title,
      description: payload.description,
      imageUrl: payload.imageUrl,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setSubmissions((prev) => [newSub, ...prev]);
    notify('success', 'Usulan materi dikirim ke antrean Menunggu Konfirmasi Admin.');
  };

  const handleUpdateSubmissionDraft = (id: string, draft: EnrichedDraft) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enrichedDraft: draft } : s))
    );
  };

  const handleApproveSubmission = (
    submission: Submission,
    code: string,
    draft: EnrichedDraft
  ) => {
    const newCard: Flashcard = {
      id: `contrib-${Date.now()}`,
      code,
      category: submission.category,
      title: submission.title,
      subtitle: draft.subtitle,
      summary: draft.summary,
      definition: draft.definition,
      classifications: draft.classifications,
      causes: draft.causes,
      causalFlow: draft.causalFlow,
      prevention: draft.prevention,
      treatment: draft.treatment,
      doctorNote: draft.doctorNote,
      references: draft.references,
      contributorName: submission.senderName,
      imageUrl: submission.imageUrl,
      updatedAt: new Date().toISOString().slice(0, 7),
      isCustom: true,
    };

    setFlashcards((prev) => [newCard, ...prev]);
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submission.id
          ? { ...s, status: 'approved', publishedCode: code, enrichedDraft: draft }
          : s
      )
    );
  };

  const handleDeleteSubmission = (id: string) => {
    setSubmissions((prev) => prev.filter((s) => s.id !== id));
  };

  // Handler Kartu Flashcard Admin
  const handleSaveFlashcard = (saved: Flashcard) => {
    setFlashcards((prev) => {
      const exists = prev.some((c) => c.id === saved.id);
      if (exists) {
        return prev.map((c) => (c.id === saved.id ? saved : c));
      }
      return [saved, ...prev];
    });
  };

  const handleDeleteFlashcard = (id: string) => {
    setFlashcards((prev) => prev.filter((c) => c.id !== id));
    if (selectedCardId === id) setSelectedCardId(null);
  };

  // Handler Kotak Kritik & Saran Website
  const handleAddFeedback = (payload: {
    senderName: string;
    topic: string;
    message: string;
    emailDelivered: boolean;
  }) => {
    const item: FeedbackItem = {
      id: `fb-${Date.now()}`,
      senderName: payload.senderName,
      topic: payload.topic,
      message: payload.message,
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    setFeedbacks((prev) => [item, ...prev]);
    if (payload.emailDelivered) {
      notify('success', 'Terima kasih! Saran & masukanmu berhasil dikirim ke email pengembang.');
    } else {
      notify('info', 'Salinan masukan tersimpan. Gunakan tombol Kirim Langsung FormSubmit untuk meneruskan ke email.');
    }
  };

  const handleToggleFeedbackRead = (id: string) => {
    setFeedbacks((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isRead: !f.isRead } : f))
    );
  };

  const handleDeleteFeedback = (id: string) => {
    setFeedbacks((prev) => prev.filter((f) => f.id !== id));
  };

  // Handler Event & Webinar (Admin)
  const handleSaveEvent = (saved: EventItem) => {
    setEvents((prev) => {
      const exists = prev.some((e) => e.id === saved.id);
      if (exists) {
        return prev.map((e) => (e.id === saved.id ? saved : e));
      }
      return [saved, ...prev];
    });
  };

  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  // Handler Ruang Kolaborasi Multidisiplin (Publik -> Admin -> Publik tanpa kontak)
  const handleSubmitCollaboration = (payload: {
    name: string;
    affiliation: string;
    expertise: string;
    contact: string;
    topic: string;
    idea: string;
  }) => {
    const entry: CollaborationRequest = {
      id: `col-${Date.now()}`,
      name: payload.name,
      affiliation: payload.affiliation,
      expertise: payload.expertise,
      contact: payload.contact,
      topic: payload.topic,
      idea: payload.idea,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setCollaborations((prev) => [entry, ...prev]);
    notify('success', 'Ajakan kolaborasi terkirim! Kontakmu dijaga privat & hanya dapat dilihat Admin.');
  };

  const handleSetCollaborationStatus = (id: string, status: 'pending' | 'approved') => {
    setCollaborations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  const handleDeleteCollaboration = (id: string) => {
    setCollaborations((prev) => prev.filter((c) => c.id !== id));
  };

  // Proyeksi publik kolaborasi: secara eksplisit HANYA memuat Nama, Jurusan/Instansi, Keahlian & Topik (TANPA kontak)
  const approvedPublicCollaborations = useMemo<PublicCollaboration[]>(
    () =>
      collaborations
        .filter((c) => c.status === 'approved')
        .map(({ id, name, affiliation, expertise, topic, createdAt }) => ({
          id,
          name,
          affiliation,
          expertise,
          topic,
          createdAt,
        })),
    [collaborations]
  );

  const handleOpenPublishedCode = (code: string) => {
    const found = flashcards.find((c) => c.code === code);
    if (found) {
      setActiveTab('pustaka');
      handleSelectCard(found.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const pendingCount = submissions.filter((s) => s.status === 'pending').length;
  const pendingCollabCount = collaborations.filter((c) => c.status === 'pending').length;
  const unreadFeedbackCount = feedbacks.filter((f) => !f.isRead).length;
  const adminBadgeCount = pendingCount + pendingCollabCount + unreadFeedbackCount;
  const totalPrivateHistory = chatHistory.length + readHistory.length;

  return (
    <div className="min-h-dvh oasen-canvas relative flex flex-col">
      {/* Lapisan pola geometris halus & ambient glow orbs */}
      <div className="fixed inset-0 oasen-geo-pattern pointer-events-none z-0" aria-hidden="true" />
      <div
        className="fixed -top-24 -left-24 w-96 h-96 rounded-full bg-teal-300/20 blur-3xl pointer-events-none animate-pulse-soft z-0"
        aria-hidden="true"
      />
      <div
        className="fixed top-1/3 -right-28 w-[26rem] h-[26rem] rounded-full bg-[#8fc3a7]/22 blur-3xl pointer-events-none animate-pulse-soft z-0"
        style={{ animationDelay: '2.2s' }}
        aria-hidden="true"
      />

      {/* Konten Utama */}
      <div className="relative z-10 flex-1 flex flex-col">
        <Header
          onOpenFeedback={() => setFeedbackOpen(true)}
          onOpenHistory={() => setHistoryOpen(true)}
          historyCount={totalPrivateHistory}
          onNavigate={handleNavigate}
          activeTab={activeTab}
          isAdmin={isAdmin}
          adminBadgeCount={adminBadgeCount}
        />

        <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 pb-8">
          {activeTab === 'beranda' && (
            <HomeTab
              messages={chatMessages}
              setMessages={setChatMessages}
              onResetChat={handleResetChat}
              onExploreLibrary={() => handleNavigate('pustaka')}
              onOpenEvents={() => handleNavigate('event')}
              onOpenAbout={() => handleNavigate('tentang')}
              libraryCount={flashcards.length}
              eventCount={events.length}
              queuedPrompt={queuedPrompt}
              onConsumeQueuedPrompt={() => setQueuedPrompt(null)}
              onRecordChatPair={handleRecordChatPair}
            />
          )}

          {activeTab === 'pustaka' && (
            <LibraryTab
              flashcards={flashcards}
              selectedCardId={selectedCardId}
              viewMode={libraryViewMode}
              onChangeViewMode={handleChangeViewMode}
              onSelectCard={handleSelectCard}
              onAskAI={handleAskAI}
            />
          )}

          {activeTab === 'event' && (
            <EventsCollabTab
              events={events}
              approvedCollaborations={approvedPublicCollaborations}
              pendingCollabCount={pendingCollabCount}
              onSubmitCollaboration={handleSubmitCollaboration}
              onOpenFeedback={() => setFeedbackOpen(true)}
            />
          )}

          {activeTab === 'kontribusi' && (
            <ContributeTab
              submissions={submissions}
              onSubmit={handleAddSubmission}
              onOpenFeedback={() => setFeedbackOpen(true)}
              onOpenPublishedCode={handleOpenPublishedCode}
            />
          )}

          {activeTab === 'tentang' && (
            <AboutTab
              aboutContent={aboutContent}
              onUpdateAbout={setAboutContent}
              isAdmin={isAdmin}
              onSetAdmin={setIsAdmin}
              onAdminLogout={handleAdminLogout}
              submissions={submissions}
              onUpdateSubmissionDraft={handleUpdateSubmissionDraft}
              onApproveSubmission={handleApproveSubmission}
              onDeleteSubmission={handleDeleteSubmission}
              flashcards={flashcards}
              onSaveFlashcard={handleSaveFlashcard}
              onDeleteFlashcard={handleDeleteFlashcard}
              events={events}
              onSaveEvent={handleSaveEvent}
              onDeleteEvent={handleDeleteEvent}
              collaborations={collaborations}
              onSetCollaborationStatus={handleSetCollaborationStatus}
              onDeleteCollaboration={handleDeleteCollaboration}
              feedbacks={feedbacks}
              onToggleFeedbackRead={handleToggleFeedbackRead}
              onDeleteFeedback={handleDeleteFeedback}
              accessLogs={accessLogs}
              onClearAccessLogs={() => setAccessLogs([])}
              onOpenFeedback={() => setFeedbackOpen(true)}
              onOpenEvents={() => handleNavigate('event')}
              onNotify={notify}
            />
          )}
        </main>

        {/* Footer Resmi di Setiap Halaman */}
        <Footer
          onNavigate={handleNavigate}
          onOpenFeedback={() => setFeedbackOpen(true)}
        />
      </div>

      {/* Navigasi Bawah Estetik (Sticky Bottom Navigation Bar) */}
      <BottomNav
        activeTab={activeTab}
        onChange={handleNavigate}
        libraryCount={flashcards.length}
        eventCount={events.length}
        adminBadgeCount={isAdmin ? adminBadgeCount : 0}
      />

      {/* Modal Riwayat Privat Pengguna (LocalStorage) */}
      <PrivateHistoryModal
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        chatHistory={chatHistory}
        readHistory={readHistory}
        onOpenCard={handleOpenCardFromHistory}
        onReaskPrompt={handleAskAI}
        onDeleteChatItem={handleDeleteChatHistoryItem}
        onDeleteReadItem={handleDeleteReadHistoryItem}
        onClearHistory={handleClearPrivateHistory}
      />

      {/* Modal Kotak Kritik & Saran Website */}
      <FeedbackModal
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        onSubmit={handleAddFeedback}
      />

      {/* Toast Notifikasi */}
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}

export default App;
