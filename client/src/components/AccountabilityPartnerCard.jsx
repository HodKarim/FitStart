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

  if (loading) {
    return (
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center">
            <svg className="w-5 h-5 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-gray-900">Accountability Partner</h2>
        </div>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-violet-200 border-t-violet-500" />
        </div>
      </div>
    );
  }

  // not in any partnership yet — show join CTA
  if (!partnership) {
    return (
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold">Accountability Partner</h2>
              <p className="text-xs text-white/70">Stay on track together</p>
            </div>
          </div>
          <p className="text-sm text-white/80 leading-relaxed mb-4">
            Get paired with another FitStart user. Send nudges to motivate each other and stay consistent with your goals.
          </p>
          <button
            onClick={handleJoin}
            disabled={joining}
            className="w-full py-2.5 bg-white text-purple-700 font-bold text-sm rounded-xl hover:bg-white/90 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
          >
            {joining ? (
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-purple-300 border-t-purple-600" />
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
      </div>
    );
  }

  // pending — waiting for a match
  if (partnership.status === "pending") {
    return (
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <svg className="w-5 h-5 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold">Waiting for Partner...</h2>
              <p className="text-xs text-white/70">You're in the queue</p>
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur rounded-xl p-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-white/25 flex items-center justify-center">
                  <span className="text-xl">🔍</span>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-amber-300 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Looking for a match</p>
                <p className="text-xs text-white/70">You'll be paired when someone else joins</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleLeave}
            disabled={leaving}
            className="w-full py-2 bg-white/20 text-white font-medium text-xs rounded-lg hover:bg-white/30 transition-all"
          >
            {leaving ? "Leaving..." : "Leave Queue"}
          </button>
        </div>
      </div>
    );
  }

  // active partnership — main view
  const partnerInitial = partner?.name?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className="card overflow-hidden">
      {/* partner header */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-800 p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Accountability Partner</h2>
              <p className="text-[10px] text-primary-200">Active partnership</p>
            </div>
          </div>
          <button
            onClick={handleLeave}
            disabled={leaving}
            className="text-[10px] text-primary-300 hover:text-red-300 transition-colors font-medium"
          >
            {leaving ? "..." : "Leave"}
          </button>
        </div>

        {/* partner info */}
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-xl p-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg">
            <span className="text-primary-900 font-bold text-sm">{partnerInitial}</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">{partner?.name || "Partner"}</p>
            <p className="text-[10px] text-primary-200">{partner?.email}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-300 font-medium">Active</span>
          </div>
        </div>
      </div>

      {/* send nudge button */}
      <div className="px-5 py-4">
        <button
          onClick={() => setShowNudgeModal(true)}
          className="w-full py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold text-sm rounded-xl hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2"
        >
          <span className="text-base">👋</span>
          Send a Nudge
        </button>
      </div>

      {/* nudge tabs */}
      <div className="flex border-t border-b border-gray-100">
        <button
          onClick={() => setTab("received")}
          className={`flex-1 py-2 text-xs font-semibold transition-colors ${
            tab === "received"
              ? "text-primary-600 border-b-2 border-primary-500 bg-primary-50/50"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Received {nudges.length > 0 && <span className="ml-1 text-[10px] bg-primary-100 text-primary-600 px-1.5 py-0.5 rounded-full">{nudges.length}</span>}
        </button>
        <button
          onClick={() => setTab("sent")}
          className={`flex-1 py-2 text-xs font-semibold transition-colors ${
            tab === "sent"
              ? "text-primary-600 border-b-2 border-primary-500 bg-primary-50/50"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Sent {sentNudges.length > 0 && <span className="ml-1 text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">{sentNudges.length}</span>}
        </button>
      </div>

      {/* nudge list */}
      <div className="px-4 py-3 max-h-[320px] overflow-y-auto">
        {tab === "received" ? (
          <NudgeHistory nudges={nudges} type="received" />
        ) : (
          <NudgeHistory nudges={sentNudges} type="sent" />
        )}
      </div>

      {/* nudge modal */}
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
