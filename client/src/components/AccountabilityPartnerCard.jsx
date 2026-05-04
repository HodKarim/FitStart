import { useState, useEffect } from "react";
import { partnerApi } from "../services/api";
import NudgeModal from "./NudgeModal";
import NudgeHistory from "./NudgeHistory";

function AccountabilityPartnerCard() {
  const [partnership, setPartnership] = useState(null);
  const [partner, setPartner] = useState(null);
  const [nudges, setNudges] = useState([]);
  const [sentNudges, setSentNudges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [showNudgeModal, setShowNudgeModal] = useState(false);
  const [tab, setTab] = useState("received");

  useEffect(() => {
    fetchPartnership();
  }, []);

  // auto-refresh while waiting for a match
  useEffect(() => {
    let interval;
    if (partnership?.status === "pending") {
      interval = setInterval(() => {
        fetchPartnership();
      }, 10000);
    }
    return () => clearInterval(interval);
  }, [partnership?.status]);

  async function fetchPartnership() {
    try {
      const res = await partnerApi.getMine();
      setPartnership(res.data.partnership);
      setPartner(res.data.partner);

      // load nudges if we have an active partner
      if (res.data.partnership?.status === "active") {
        const [received, sent] = await Promise.all([
          partnerApi.getNudges(),
          partnerApi.getSentNudges(),
        ]);
        setNudges(received.data.nudges);
        setSentNudges(sent.data.nudges);
      }
    } catch (err) {
      console.error("Failed to load partnership:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleJoin() {
    setJoining(true);
    try {
      const res = await partnerApi.join();
      setPartnership(res.data.partnership);
      setPartner(res.data.partner);
    } catch (err) {
      console.error("Join failed:", err);
    } finally {
      setJoining(false);
    }
  }

  async function handleLeave() {
    setLeaving(true);
    try {
      await partnerApi.leave();
      setPartnership(null);
      setPartner(null);
      setNudges([]);
      setSentNudges([]);
    } catch (err) {
      console.error("Leave failed:", err);
    } finally {
      setLeaving(false);
    }
  }

  // how many days since partnership started
  function daysSince(dateStr) {
    const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24));
    return diff <= 0 ? "Today" : diff === 1 ? "1 day ago" : `${diff} days ago`;
  }

  if (loading) {
    return (
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-gray-900">Accountability Partner</h2>
        </div>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary-200 border-t-primary-500" />
        </div>
      </div>
    );
  }

  // not in any partnership yet — full-width banner CTA
  if (!partnership) {
    return (
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 p-6 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold">Find an Accountability Partner</h2>
                <p className="text-xs text-white/70 max-w-sm">Get paired with another FitStart user. Send nudges to motivate each other and stay consistent with your goals.</p>
              </div>
            </div>
            <button
              onClick={handleJoin}
              disabled={joining}
              className="px-6 py-3 bg-white text-primary-800 font-bold text-sm rounded-xl hover:bg-white/90 transition-all duration-200 shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {joining ? (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-300 border-t-primary-600" />
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                  Find My Partner
                </>
              )}
            </button>
          </div>
          <p className="text-[11px] text-white/50 mt-3 sm:pl-[60px]">
            You&apos;ll be randomly paired with another FitStart user. Send nudges to keep each other accountable.
          </p>
        </div>
      </div>
    );
  }

  // pending — waiting for a match
  if (partnership.status === "pending") {
    return (
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 p-6 text-white">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <svg className="w-6 h-6 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold">Waiting for a match...</h2>
                <p className="text-xs text-white/70">You&apos;re in the queue. You&apos;ll be paired as soon as another Spartan joins.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur rounded-xl px-4 py-2">
                <div className="w-10 h-10 rounded-full bg-white/25 flex items-center justify-center">
                  <span className="text-xl">🔍</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Looking for a match</p>
                  <p className="text-xs text-white/70">Checking every 10s</p>
                </div>
              </div>
              <button
                onClick={handleLeave}
                disabled={leaving}
                className="py-2 px-4 bg-white/20 text-white font-medium text-xs rounded-lg hover:bg-white/30 transition-all"
              >
                {leaving ? "Leaving..." : "Leave Queue"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // active partnership — full-width layout
  const partnerInitial = partner?.name?.charAt(0)?.toUpperCase() || "?";
  const partnerSince = partnership.createdAt ? daysSince(partnership.createdAt) : "";

  return (
    <div className="card overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
        {/* Left: Partner info */}
        <div className="lg:col-span-2 bg-gradient-to-br from-primary-700 to-primary-800 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-xs font-semibold text-white/80">Accountability Partner</span>
            </div>
            <button
              onClick={handleLeave}
              disabled={leaving}
              className="text-[11px] text-primary-300 hover:text-red-300 transition-colors font-medium"
            >
              {leaving ? "..." : "Leave Partnership"}
            </button>
          </div>

          <div className="flex items-center gap-4 mb-5">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg">
              <span className="text-primary-900 font-bold text-lg">{partnerInitial}</span>
            </div>
            <div>
              <p className="font-bold text-white">{partner?.name || "Partner"}</p>
              <p className="text-xs text-primary-200">{partner?.email}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] text-green-300 font-medium">Active</span>
                {partnerSince && <span className="text-[10px] text-primary-300">&middot; Partner since {partnerSince}</span>}
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowNudgeModal(true)}
            className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-primary-900 font-bold text-sm rounded-xl hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span className="text-base">👋</span>
            Send a Nudge
          </button>
        </div>

        {/* Right: Nudge history */}
        <div className="lg:col-span-3 bg-white">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
            <div className="flex">
              <button
                onClick={() => setTab("received")}
                className={`px-4 py-2 text-xs font-semibold transition-all border-b-2 ${
                  tab === "received"
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Received {nudges.length > 0 && <span className="ml-1 text-[10px] bg-primary-100 text-primary-600 px-1.5 py-0.5 rounded-full">{nudges.length}</span>}
              </button>
              <button
                onClick={() => setTab("sent")}
                className={`px-4 py-2 text-xs font-semibold transition-all border-b-2 ${
                  tab === "sent"
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Sent {sentNudges.length > 0 && <span className="ml-1 text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">{sentNudges.length}</span>}
              </button>
            </div>
            <button
              onClick={fetchPartnership}
              className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-all"
              title="Refresh"
            >
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
          <div className="px-5 py-3 max-h-[380px] overflow-y-auto">
            {tab === "received" ? (
              <NudgeHistory nudges={nudges} type="received" />
            ) : (
              <NudgeHistory nudges={sentNudges} type="sent" />
            )}
          </div>
        </div>
      </div>

      <NudgeModal
        isOpen={showNudgeModal}
        onClose={() => setShowNudgeModal(false)}
        partnerName={partner?.name?.split(" ")[0] || "Partner"}
        onNudgeSent={fetchPartnership}
      />
    </div>
  );
}

export default AccountabilityPartnerCard;
