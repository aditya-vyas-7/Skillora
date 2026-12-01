import React, { useState, useEffect } from 'react';
import {
  Shield,
  CheckCircle,
  XCircle,
  DollarSign,
  TrendingUp,
  RotateCcw,
  BookOpen,
  Users,
  Eye,
  AlertTriangle,
  Layers,
  Sparkles
} from 'lucide-react';
import { Course, Transaction } from '../types';

interface AdminModerationProps {
  onSelectCourse: (course: Course) => void;
}

export const AdminModeration: React.FC<AdminModerationProps> = ({ onSelectCourse }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<'moderation' | 'ledger' | 'refunds'>('moderation');
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const fetchAdminData = async () => {
    try {
      const [coursesRes, txRes] = await Promise.all([
        fetch('/api/courses?includeAll=true'),
        fetch('/api/transactions'),
      ]);

      if (coursesRes.ok) {
        const data = await coursesRes.json();
        setCourses(data.courses || []);
      }
      if (txRes.ok) {
        const data = await txRes.json();
        setTransactions(data.transactions || []);
      }
    } catch (err) {
      console.error('Failed to load admin data:', err);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleUpdateCourseStatus = async (courseId: string, status: 'published' | 'rejected') => {
    try {
      const res = await fetch(`/api/courses/${courseId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setActionMessage(`Course status set to ${status.toUpperCase()}`);
        await fetchAdminData();
      }
    } catch (err) {}
  };

  const handleApproveRefund = async (txId: string) => {
    try {
      const res = await fetch(`/api/transactions/${txId}/approve-refund`, {
        method: 'POST',
      });
      if (res.ok) {
        setActionMessage(`Refund approved for Transaction ${txId}`);
        await fetchAdminData();
      }
    } catch (err) {}
  };

  // Platform Level Analytics
  const totalGMV = transactions.reduce((acc, t) => acc + (t.status !== 'refunded' ? t.netPaid : 0), 0);
  const totalCreatorPayouts = transactions.reduce((acc, t) => acc + (t.status !== 'refunded' ? t.creatorEarnings : 0), 0);
  const totalPlatformMargin = transactions.reduce((acc, t) => acc + (t.status !== 'refunded' ? t.platformEarnings : 0), 0);

  const pendingCourses = courses.filter((c) => c.status === 'under_moderation');
  const refundRequests = transactions.filter((t) => t.status === 'refund_requested');

  return (
    <div className="min-h-screen bg-transparent text-slate-100 py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-[#181822] via-[#121216] to-[#181822] border border-white/[0.08] rounded-2xl shadow-solid-card flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shadow-glow-purple">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading text-2xl font-bold text-white">Admin & Moderation Panel</h1>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Platform Root
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Marketplace Integrity, Content Verification & Financial Payout Ledger
              </p>
            </div>
          </div>
        </div>

        {/* Global Overview Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl shadow-solid-card space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span>Gross Merchandise Value (GMV)</span>
              <DollarSign className="w-4 h-4 text-brand-400" />
            </div>
            <div className="font-mono text-2xl font-bold text-white">₹{totalGMV.toLocaleString()}</div>
            <div className="font-mono text-[10px] text-slate-500">Gross learner purchases</div>
          </div>

          <div className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl shadow-solid-card space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span>Creator Payouts</span>
              <Users className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-mono text-2xl font-bold text-emerald-400">
              ₹{Math.round(totalCreatorPayouts).toLocaleString()}
            </div>
            <div className="font-mono text-[10px] text-slate-500">Transparent creator splits</div>
          </div>

          <div className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl shadow-solid-card space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span>Net Platform Margin</span>
              <TrendingUp className="w-4 h-4 text-gold-400" />
            </div>
            <div className="font-mono text-2xl font-bold text-gold-400">
              ₹{Math.round(totalPlatformMargin).toLocaleString()}
            </div>
            <div className="font-mono text-[10px] text-slate-500">Retained for CDN & operations</div>
          </div>

          <div className="p-5 bg-[#121216] border border-white/[0.08] rounded-2xl shadow-solid-card space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span>Moderation Action Items</span>
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            </div>
            <div className="font-mono text-2xl font-bold text-white">
              {pendingCourses.length + refundRequests.length}
            </div>
            <div className="font-mono text-[10px] text-amber-400">
              {pendingCourses.length} pending courses • {refundRequests.length} refunds
            </div>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] overflow-x-auto no-scrollbar touch-pan-x whitespace-nowrap min-h-[48px]">
          <button
            onClick={() => setActiveTab('moderation')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'moderation'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Course Moderation ({courses.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('ledger')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'ledger'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Financial & Payout Ledger ({transactions.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('refunds')}
            className={`min-h-[44px] pb-3 px-4 text-xs font-semibold flex items-center gap-2 border-b-2 transition-colors touch-manipulation ${
              activeTab === 'refunds'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Refund Review Queue ({refundRequests.length})</span>
          </button>
        </div>

        {/* Action Alert */}
        {actionMessage && (
          <div className="p-4 rounded-xl bg-brand-500/10 text-brand-300 border border-brand-500/20 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{actionMessage}</span>
            </div>
            <button
              onClick={() => setActionMessage(null)}
              className="text-slate-400 hover:text-white font-mono"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Tab 1: Course Moderation */}
        {activeTab === 'moderation' && (
          <div className="bg-[#121216] border border-white/[0.08] rounded-2xl overflow-hidden shadow-solid-card">
            <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base font-bold text-white">Course Approval Workflow</h3>
                <p className="text-xs text-slate-400">
                  Review submitted courses for practical outcomes, curriculum quality, and price compliance before publishing.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#09090B] font-mono text-[11px] text-slate-400 uppercase tracking-wider border-b border-white/[0.08]">
                  <tr>
                    <th className="py-3 px-4">Course Title</th>
                    <th className="py-3 px-4">Instructor</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {courses.map((course) => (
                    <tr key={course.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-white max-w-xs truncate">
                        <div className="flex items-center gap-2">
                          {course.isOriginal && (
                            <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-gold-500/20 text-gold-400 border border-gold-500/30">
                              Original
                            </span>
                          )}
                          <span className="truncate">{course.title}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">{course.instructor.name}</td>
                      <td className="py-3.5 px-4 font-mono text-brand-400">{course.category}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-white">₹{course.price}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 rounded-full capitalize ${
                            course.status === 'published'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : course.status === 'under_moderation'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              : 'bg-red-500/10 text-red-400 border border-red-500/20'
                          }`}
                        >
                          {course.status || 'published'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onSelectCourse(course)}
                            className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-colors"
                            title="Preview Course"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          {course.status !== 'published' && (
                            <button
                              onClick={() => handleUpdateCourseStatus(course.id, 'published')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 border border-emerald-500/30 text-xs font-semibold transition-colors flex items-center gap-1"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>Approve</span>
                            </button>
                          )}
                          {course.status !== 'rejected' && (
                            <button
                              onClick={() => handleUpdateCourseStatus(course.id, 'rejected')}
                              className="px-2.5 py-1 rounded-lg bg-red-600/10 text-red-400 hover:bg-red-600/20 border border-red-500/20 text-xs transition-colors"
                            >
                              Reject
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Financial Ledger */}
        {activeTab === 'ledger' && (
          <div className="bg-[#121216] border border-white/[0.08] rounded-2xl overflow-hidden shadow-solid-card">
            <div className="p-5 border-b border-white/[0.08]">
              <h3 className="font-heading text-base font-bold text-white">Transaction & Commission Split Ledger</h3>
              <p className="text-xs text-slate-400">
                Audited ledger showing promotional coupons, gross amounts, creator payouts, and net platform margins.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#09090B] font-mono text-[11px] text-slate-400 uppercase tracking-wider border-b border-white/[0.08]">
                  <tr>
                    <th className="py-3 px-4">ID</th>
                    <th className="py-3 px-4">Learner</th>
                    <th className="py-3 px-4">Course / Item</th>
                    <th className="py-3 px-4">Net Paid</th>
                    <th className="py-3 px-4">Coupon</th>
                    <th className="py-3 px-4">Split (Creator/Plat)</th>
                    <th className="py-3 px-4">Creator Payout</th>
                    <th className="py-3 px-4">Platform Margin</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-4 font-mono text-slate-400">{tx.id}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-white">{tx.userName}</div>
                        <div className="text-[10px] text-slate-500">{tx.paymentMethod}</div>
                      </td>
                      <td className="py-3.5 px-4 font-medium max-w-xs truncate">{tx.courseTitle}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-white">₹{tx.netPaid}</td>
                      <td className="py-3.5 px-4 font-mono text-[11px]">
                        {tx.couponCode ? (
                          <span className="px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
                            {tx.couponCode}
                          </span>
                        ) : (
                          <span className="text-slate-600">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs">
                        {tx.creatorSharePercent}% / {tx.platformMarginPercent}%
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">
                        ₹{tx.creatorEarnings}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-gold-400">
                        ₹{tx.platformEarnings}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 rounded-full capitalize ${
                            tx.status === 'completed'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : tx.status === 'refund_requested'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              : 'bg-red-500/10 text-red-400 border border-red-500/20'
                          }`}
                        >
                          {tx.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Refund Review Queue */}
        {activeTab === 'refunds' && (
          <div className="bg-[#121216] border border-white/[0.08] rounded-2xl overflow-hidden shadow-solid-card">
            <div className="p-5 border-b border-white/[0.08]">
              <h3 className="font-heading text-base font-bold text-white">Refund Request Review</h3>
              <p className="text-xs text-slate-400">
                Review refund requests initiated by learners within the 30-day / &lt;20% completion policy.
              </p>
            </div>

            {refundRequests.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-xs">
                No pending refund requests in queue.
              </div>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {refundRequests.map((tx) => (
                  <div key={tx.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-white">{tx.userName}</span>
                        <span className="font-mono text-xs text-slate-400">({tx.userEmail})</span>
                      </div>
                      <div className="text-xs text-slate-300 font-medium">{tx.courseTitle}</div>
                      <p className="text-xs text-amber-400 italic">Reason: "{tx.refundReason || 'Accidental purchase'}"</p>
                      <div className="font-mono text-[11px] text-slate-400 pt-1">
                        Amount to refund: <span className="font-bold text-white">₹{tx.netPaid}</span> via {tx.paymentMethod}
                      </div>
                    </div>

                    <button
                      onClick={() => handleApproveRefund(tx.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-glow-purple"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Approve & Disburse Refund</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
