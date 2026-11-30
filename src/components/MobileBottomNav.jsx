import React, { useState, useEffect } from 'react';
import {
  Compass,
  Video,
  BookOpen,
  RotateCcw,
  BarChart3,
  Award,
  Shield,
  Menu,
  X,
  Sun,
  Moon,
  SlidersHorizontal,
  ChevronRight,
  ChevronLeft,
  Check,
  Volume2,
  VolumeX,
  Unlock,
  Lock,
  LogOut
} from 'lucide-react';
import sounds from '../utils/soundEffects';
import { useTheme } from '../context/ThemeContext';
import { useLearning } from '../context/LearningContext';

const DEFAULT_PINNED = ['roadmap', 'videos', 'practice', 'wrong'];

export const MobileBottomNav = ({ currentTab, onSelectTab, wrongCount = 0 }) => {
  const { isDark, toggleTheme } = useTheme();
  const {
    currentAccount,
    logout,
    soundEnabled,
    toggleSound,
    isFreeMode,
    toggleFreeMode
  } = useLearning();

  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [pinnedIds, setPinnedIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('mobile_bottom_tabs') || 'null');
      if (Array.isArray(saved) && saved.length > 0 && saved.length <= 4) {
        return saved;
      }
    } catch { /* ignore */ }
    return DEFAULT_PINNED;
  });

  useEffect(() => {
    try {
      localStorage.setItem('mobile_bottom_tabs', JSON.stringify(pinnedIds));
    } catch { /* ignore */ }
  }, [pinnedIds]);

  const allItems = [
    {
      id: 'roadmap',
      label: 'Lộ Trình',
      icon: Compass,
      tileBg: 'bg-blue-100 text-blue-700',
      badge: null
    },
    {
      id: 'videos',
      label: 'Bài Giảng',
      icon: Video,
      tileBg: 'bg-amber-100 text-amber-700',
      badge: null
    },
    {
      id: 'practice',
      label: 'Luyện Thi',
      icon: BookOpen,
      tileBg: 'bg-emerald-100 text-emerald-700',
      badge: null
    },
    {
      id: 'wrong',
      label: 'Sửa Sai',
      icon: RotateCcw,
      tileBg: 'bg-rose-100 text-rose-600',
      badge: wrongCount > 0 ? wrongCount : null
    },
    {
      id: 'dashboard',
      label: 'Phụ Huynh',
      icon: BarChart3,
      tileBg: 'bg-purple-100 text-purple-700',
      badge: null
    },
    {
      id: 'badges',
      label: 'Bộ Sưu Tập',
      icon: Award,
      tileBg: 'bg-cyan-100 text-cyan-700',
      badge: null
    },
    ...(currentAccount?.role === 'admin'
      ? [
          {
            id: 'members',
            label: 'Quản Trị',
            icon: Shield,
            tileBg: 'bg-indigo-100 text-indigo-700',
            badge: null
          }
        ]
      : [])
  ];

  const validIds = new Set(allItems.map((i) => i.id));
  const activePinned = pinnedIds
    .filter((id) => validIds.has(id))
    .slice(0, 4)
    .map((id) => allItems.find((i) => i.id === id))
    .filter(Boolean);

  const bottomTabs = activePinned.length > 0 ? activePinned : allItems.slice(0, 4);

  const handleTogglePin = (id) => {
    sounds.playClick();
    setPinnedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 1) return prev; // Keep at least 1
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const closeSheet = () => {
    setIsSheetOpen(false);
    setIsCustomizing(false);
  };

  return (
    <>
      {/* ==================== "THÊM" BOTTOM SHEET DRAWER (< MD) ==================== */}
      {isSheetOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/55 backdrop-blur-xs"
          onClick={closeSheet}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full rounded-t-[28px] px-4 pt-3 pb-24 max-h-[85vh] overflow-y-auto animate-slide-up border-t shadow-2xl ${
              isDark
                ? 'bg-[#0c2050] border-white/15 text-slate-100'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            {/* Drag Handle */}
            <div className="flex justify-center mb-3">
              <div
                className={`w-10 h-1.5 rounded-full ${
                  isDark ? 'bg-white/25' : 'bg-slate-300'
                }`}
              />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {isCustomizing && (
                  <button
                    onClick={() => {
                      sounds.playClick();
                      setIsCustomizing(false);
                    }}
                    className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-white/10 border-white/10 text-white hover:bg-white/20'
                        : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )}
                <h3 className="text-lg font-black tracking-tight">
                  {isCustomizing ? 'Tùy chỉnh thanh dưới' : 'Thêm'}
                </h3>
              </div>

              <button
                onClick={() => {
                  sounds.playClick();
                  closeSheet();
                }}
                className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-white/10 border-white/10 text-slate-200 hover:bg-white/20'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                }`}
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!isCustomizing ? (
              <>
                {/* 4-Column Tile Grid matching reference UI */}
                <div className="grid grid-cols-4 gap-2.5 mb-4">
                  {allItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          sounds.playClick();
                          onSelectTab(item.id);
                          closeSheet();
                        }}
                        className={`relative flex flex-col items-center justify-center py-3 px-1.5 rounded-2xl border transition-all active:scale-95 cursor-pointer ${
                          isDark
                            ? isActive
                              ? 'bg-[#17357a] border-emerald-400/60 shadow-md'
                              : 'bg-[#122b66]/80 border-white/10 hover:bg-[#17357a]'
                            : isActive
                            ? 'bg-emerald-50 border-emerald-300 shadow-sm'
                            : 'bg-slate-50/90 border-slate-200/80 hover:bg-slate-100'
                        }`}
                      >
                        {item.badge && (
                          <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-amber-400 text-amber-950 font-black text-[10px] shadow-xs">
                            {item.badge}
                          </span>
                        )}
                        <div
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-1.5 shadow-xs ${item.tileBg}`}
                        >
                          <Icon className="w-5 h-5 stroke-[2.2]" />
                        </div>
                        <span
                          className={`text-[11px] font-bold text-center leading-tight line-clamp-2 ${
                            isDark ? 'text-slate-100' : 'text-slate-700'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Action Cards (Theme Toggle, Quick Controls, Customize Bar) */}
                <div className="space-y-2.5">
                  {/* Light / Dark Mode Switch */}
                  <button
                    onClick={() => {
                      sounds.playClick();
                      toggleTheme();
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#122b66]/90 border-white/10 hover:bg-[#17357a]'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isDark
                            ? 'bg-amber-100 text-amber-600'
                            : 'bg-indigo-100 text-indigo-700'
                        }`}
                      >
                        {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-extrabold">
                          {isDark ? 'Chế độ Tối (Dark)' : 'Chế độ Sáng (Light)'}
                        </div>
                        <div
                          className={`text-xs font-semibold ${
                            isDark ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          Chạm để chuyển sang {isDark ? 'giao diện Sáng' : 'giao diện Tối'}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center ${
                        isDark ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
                      }`}
                    >
                      <div className="w-5 h-5 rounded-full bg-white shadow-sm" />
                    </div>
                  </button>

                  {/* Quick Toggles Row: Sound & Free Mode */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => {
                        toggleSound();
                      }}
                      className={`flex items-center gap-2.5 p-3 rounded-2xl border transition-all cursor-pointer ${
                        isDark
                          ? 'bg-[#122b66]/90 border-white/10 hover:bg-[#17357a]'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          soundEnabled
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                      </div>
                      <div className="text-left min-w-0">
                        <div className="text-xs font-extrabold truncate">Âm thanh</div>
                        <div className={`text-[11px] font-semibold ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                          {soundEnabled ? 'Đang bật' : 'Đã tắt'}
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        toggleFreeMode();
                      }}
                      className={`flex items-center gap-2.5 p-3 rounded-2xl border transition-all cursor-pointer ${
                        isDark
                          ? 'bg-[#122b66]/90 border-white/10 hover:bg-[#17357a]'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isFreeMode
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {isFreeMode ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                      </div>
                      <div className="text-left min-w-0">
                        <div className="text-xs font-extrabold truncate">Mở tuần</div>
                        <div className={`text-[11px] font-semibold ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
                          {isFreeMode ? 'Mở tự do' : 'Theo tiến độ'}
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Customize Bottom Bar */}
                  <button
                    onClick={() => {
                      sounds.playClick();
                      setIsCustomizing(true);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#122b66]/90 border-white/10 hover:bg-[#17357a]'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                        <SlidersHorizontal className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-extrabold">Tùy chỉnh thanh dưới</div>
                        <div
                          className={`text-xs font-semibold ${
                            isDark ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          Chọn tối đa 4 nút hay dùng ({bottomTabs.length}/4)
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 ${isDark ? 'text-slate-300' : 'text-slate-400'}`} />
                  </button>

                  {/* Logout Row */}
                  {currentAccount && (
                    <button
                      onClick={() => {
                        if (window.confirm(`Đăng xuất tài khoản "${currentAccount.name}"?`)) {
                          closeSheet();
                          logout();
                        }
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                        isDark
                          ? 'bg-rose-950/40 border-rose-500/25 text-rose-200 hover:bg-rose-950/60'
                          : 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                          <LogOut className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-extrabold">
                          Đăng xuất ({currentAccount.name})
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 opacity-70" />
                    </button>
                  )}
                </div>
              </>
            ) : (
              /* Customize Bottom Bar Checklist */
              <div className="space-y-2">
                <p
                  className={`text-xs font-semibold mb-3 ${
                    isDark ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  Chọn tối đa 4 mục hiển thị cố định cạnh nút <strong>Thêm</strong>:
                </p>
                {allItems.map((item) => {
                  const Icon = item.icon;
                  const checked = pinnedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleTogglePin(item.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                        isDark
                          ? checked
                            ? 'bg-[#17357a] border-emerald-400/60'
                            : 'bg-[#122b66]/70 border-white/10'
                          : checked
                          ? 'bg-emerald-50 border-emerald-300'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.tileBg}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold">{item.label}</span>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                          checked
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : isDark
                            ? 'border-white/25'
                            : 'border-slate-300'
                        }`}
                      >
                        {checked && <Check className="w-4 h-4 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== FLOATING ROUNDED BOTTOM DOCK (< MD) ==================== */}
      <nav
        className={`md:hidden fixed bottom-2.5 left-2.5 right-2.5 z-50 rounded-[26px] border px-2 py-1.5 backdrop-blur-xl transition-all safe-bottom ${
          isDark
            ? 'bg-[#0b204d]/95 border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
            : 'bg-white/95 border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.12)]'
        }`}
      >
        <div className="flex items-center justify-between gap-1">
          {bottomTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = !isSheetOpen && currentTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  sounds.playClick();
                  closeSheet();
                  onSelectTab(tab.id);
                }}
                className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl transition-all relative cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'text-emerald-300 font-extrabold'
                      : 'text-emerald-700 font-extrabold'
                    : isDark
                    ? 'text-slate-300 hover:text-white font-semibold'
                    : 'text-slate-500 hover:text-slate-800 font-semibold'
                }`}
              >
                <Icon
                  className={`w-5 h-5 mb-0.5 transition-transform ${
                    isActive ? 'scale-110 stroke-[2.4]' : 'stroke-[1.9]'
                  }`}
                />
                <span className="text-[10px] leading-tight whitespace-nowrap truncate max-w-[64px]">
                  {tab.label}
                </span>

                {tab.badge && (
                  <span className="absolute top-0.5 right-1.5 min-w-[16px] h-[16px] px-1 flex items-center justify-center bg-amber-400 text-amber-950 font-black text-[9px] rounded-full shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* "Thêm" Mint Pill Button (matching reference screenshots) */}
          <button
            onClick={() => {
              sounds.playClick();
              setIsCustomizing(false);
              setIsSheetOpen((prev) => !prev);
            }}
            className={`flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-2xl transition-all cursor-pointer ${
              isSheetOpen
                ? 'bg-[#dcfce7] text-[#047857] font-black shadow-sm scale-[1.03]'
                : isDark
                ? 'bg-emerald-400/15 text-emerald-300 hover:bg-emerald-400/25 font-bold'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold'
            }`}
          >
            <Menu className={`w-5 h-5 mb-0.5 ${isSheetOpen ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
            <span className="text-[10px] leading-tight whitespace-nowrap">Thêm</span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default MobileBottomNav;
