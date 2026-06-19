import { Phone, Plus, LogOut, X } from "lucide-react";
import { formatRelativeDate } from "../utils/format";

const Sidebar = ({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewConsultation,
  user,
  onLogout,
  isOpen,
  onClose,
}) => {
  const displayName = user?.fullname || "John Doe";
  const initials = displayName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static z-40 top-0 left-0 h-full w-72 bg-espresso-900 text-sand-100 flex flex-col transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sand-400/20 flex items-center justify-center">
              <Phone className="w-5 h-5 text-sand-400" />
            </div>
            <div>
              <p className="font-serif text-base leading-tight text-sand-50">AI Medical</p>
              <p className="text-[11px] tracking-widest text-sand-400">CHATBOT</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-sand-200 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* New consultation */}
        <div className="px-5 pt-5">
          <button
            onClick={onNewConsultation}
            className="w-full flex items-center justify-center gap-2 border border-sand-400/40 rounded-xl py-2.5 text-sm font-medium text-sand-50 hover:bg-white/5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Consultation
          </button>
        </div>

        {/* Recent list */}
        <div className="px-5 pt-6 pb-2">
          <p className="text-[11px] tracking-widest text-sand-400/70">RECENT</p>
        </div>
        <div className="flex-1 overflow-y-auto scroll-thin scroll-thin-dark px-3 space-y-1">
          {sessions.map((session) => {
            const active = session.id === activeSessionId;
            return (
              <button
                key={session.id}
                onClick={() => onSelectSession(session.id)}
                className={`w-full text-left rounded-xl px-3 py-3 transition-colors ${
                  active ? "bg-white/10" : "hover:bg-white/5"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={`text-sm font-medium truncate ${
                      active ? "text-sand-50" : "text-sand-100/90"
                    }`}
                  >
                    {session.title}
                  </p>
                  <span className="text-[11px] text-sand-100/40 whitespace-nowrap shrink-0 mt-0.5">
                    {formatRelativeDate(session.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-sand-100/40 truncate mt-0.5">{session.snippet}</p>
              </button>
            );
          })}
        </div>

        {/* User footer */}
        <div className="px-5 py-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-sand-400/20 text-sand-400 flex items-center justify-center text-xs font-semibold shrink-0">
              {initials || "JD"}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-sand-50 truncate">{displayName}</p>
              <p className="text-xs text-sand-100/40">Patient</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            title="Log out"
            className="text-sand-100/50 hover:text-sand-50 transition-colors shrink-0"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
