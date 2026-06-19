import { useState } from "react";
import { Stethoscope, Pill, Star, Info, X, Check } from "lucide-react";
import { getRecommendedDoctors, getRecommendedMedicines } from "../data/medicalData";

const statusStyles = {
  Available: "bg-sage-500/10 text-sage-500",
  Busy: "bg-sand-200 text-espresso-900/50",
};

const RightPanel = ({ tag, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState("doctors");
  const [bookedIds, setBookedIds] = useState([]);

  const doctors = getRecommendedDoctors(tag);
  const meds = getRecommendedMedicines(tag);

  const handleBook = (id) => {
    setBookedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 xl:hidden" onClick={onClose} />
      )}

      <aside
        className={`fixed xl:static z-40 top-0 right-0 h-full w-80 sm:w-96 bg-white border-l border-sand-200 flex flex-col transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "translate-x-full xl:translate-x-0"
        }`}
      >
        {/* Tabs */}
        <div className="flex items-center border-b border-sand-200 relative">
          <button
            onClick={() => setActiveTab("doctors")}
            className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold tracking-wide transition-colors ${
              activeTab === "doctors" ? "text-espresso-900" : "text-espresso-900/35"
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            DOCTORS
          </button>
          <button
            onClick={() => setActiveTab("medicines")}
            className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold tracking-wide transition-colors ${
              activeTab === "medicines" ? "text-espresso-900" : "text-espresso-900/35"
            }`}
          >
            <Pill className="w-4 h-4" />
            MEDICINES
          </button>
          <button onClick={onClose} className="xl:hidden absolute right-3 top-3 text-espresso-900/40">
            <X className="w-5 h-5" />
          </button>
          <div
            className={`absolute bottom-0 h-0.5 w-1/2 bg-sand-400 transition-transform duration-200 ${
              activeTab === "medicines" ? "translate-x-full" : "translate-x-0"
            }`}
          />
        </div>

        <div className="flex-1 overflow-y-auto scroll-thin px-5 py-5">
          {activeTab === "doctors" ? (
            <>
              <p className="text-[11px] tracking-widest text-sand-400 font-semibold mb-4">
                RECOMMENDED DOCTORS
              </p>
              <div className="space-y-4">
                {doctors.map((doc) => {
                  const booked = bookedIds.includes(doc.id);
                  return (
                    <div
                      key={doc.id}
                      className="border border-sand-200 rounded-2xl p-4 hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-full bg-sand-100 text-espresso-900 flex items-center justify-center font-serif font-semibold shrink-0">
                          {doc.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-espresso-900 truncate">{doc.name}</p>
                            <span
                              className={`text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 ${statusStyles[doc.status]}`}
                            >
                              {doc.status}
                            </span>
                          </div>
                          <p className="text-sm text-sand-400 font-medium">{doc.specialty}</p>
                          <div className="flex items-center gap-1 mt-1 text-sm text-espresso-900/70">
                            <Star className="w-3.5 h-3.5 fill-sand-400 text-sand-400" />
                            {doc.rating}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleBook(doc.id)}
                        disabled={booked}
                        className={`mt-3 w-full rounded-xl py-2 text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
                          booked
                            ? "bg-sage-500/10 text-sage-500 cursor-default"
                            : "border border-sand-300 text-espresso-900 hover:bg-sand-50"
                        }`}
                      >
                        {booked ? (
                          <>
                            <Check className="w-4 h-4" /> Requested
                          </>
                        ) : (
                          "Book Appointment"
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <p className="text-[11px] tracking-widest text-sand-400 font-semibold mb-4">
                SUGGESTED MEDICINES
              </p>
              <div className="space-y-4">
                {meds.map((med) => (
                  <div key={med.id} className="border border-sand-200 rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-full bg-sand-100 text-sand-400 flex items-center justify-center shrink-0">
                        <Pill className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-espresso-900">{med.name}</p>
                        <p className="text-sm text-sand-400 font-medium">{med.type}</p>
                        <p className="text-xs text-espresso-900/50 mt-1 leading-relaxed">{med.note}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Disclaimer */}
        <div className="px-5 py-4 border-t border-sand-200 bg-sand-50">
          <div className="flex items-start gap-2 text-xs text-espresso-900/60">
            <Info className="w-4 h-4 text-sand-400 shrink-0 mt-0.5" />
            <p>
              This chatbot provides general information only. Always consult a licensed physician for
              medical advice.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default RightPanel;
