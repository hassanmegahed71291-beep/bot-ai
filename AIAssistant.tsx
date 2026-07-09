import { useState } from 'react';
import {
  Bot, Sparkles, Send, FileText, ShieldCheck,
  AlertTriangle, ListChecks, BarChart3, BookOpen, Copy, Check,
} from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n } from '../i18n';

const tools = [
  { id: 'iso', icon: BookOpen, title: 'Explain ISO', desc: 'Get clear explanations of any ISO clause', color: 'from-space-500 to-space-700' },
  { id: 'sop', icon: FileText, title: 'Create SOP', desc: 'Generate Standard Operating Procedures', color: 'from-aqua-500 to-aqua-700' },
  { id: 'capa', icon: ShieldCheck, title: 'Create CAPA', desc: 'Corrective & Preventive Action plans', color: 'from-amber-500 to-orange-600' },
  { id: 'checklist', icon: ListChecks, title: 'Checklists', desc: 'Build inspection & audit checklists', color: 'from-purple-500 to-space-700' },
  { id: 'defect', icon: AlertTriangle, title: 'Defect Analysis', desc: 'Analyze and categorize defects', color: 'from-red-500 to-rose-700' },
  { id: 'report', icon: BarChart3, title: 'Write Reports', desc: 'Generate professional quality reports', color: 'from-space-400 to-aqua-500' },
];

const sampleResponses: Record<string, string> = {
  iso: `**ISO 9001:2015 — Clause 7.5: Documented Information**

**7.5.1 General** — The QMS must include documented information required by the standard and necessary for effectiveness.

**7.5.2 Creating and Updating** — Ensure appropriate:
• Identification and description (title, date, author, reference)
• Format (paper, electronic, image)
• Review and approval for suitability and adequacy

**7.5.3 Control of Documented Information**
• Available and suitable for use, where and when needed
• Adequately protected (loss of confidentiality, improper use, loss of integrity)

**Key Insight:** Documented information must be controlled to ensure version accuracy and prevent obsolete document usage. Consider a digital QMS for real-time version control.`,
  sop: `**Standard Operating Procedure: Incoming Material Inspection**

**1. Purpose**
To establish a systematic procedure for inspecting incoming materials to ensure conformance to quality requirements.

**2. Scope**
Applies to all raw materials, components, and sub-assemblies received from suppliers.

**3. Procedure**
3.1 Verify packing list against purchase order
3.2 Inspect packaging for damage
3.3 Sample per AQL 2.5 (Level II)
3.4 Record measurements on Form QC-001
3.5 Tag as Accepted (Green) or Rejected (Red)
3.6 Update ERP system with inspection results

**4. References**
• ISO 9001:2015 Clause 8.6
• Supplier Quality Manual

**5. Records**
• Incoming Inspection Report (QC-001)
• Nonconformance Report (NC-002)`,
  capa: `**CAPA Report: CAPA-2026-0047**

**Problem Statement:** Customer reported 3 units with surface scratches on Batch #B-2026-0312.

**Root Cause Analysis (5-Why):**
1. Why scratches? → Handling during packaging
2. Why handling damage? → No protective layer between units
3. Why no protective layer? → Packaging spec not updated
4. Why not updated? → Change in supplier not communicated
5. Why not communicated? → No supplier change notification process

**Corrective Action:**
• Rework affected batch (3 units) — Owner: QA, Due: 3 days
• Update packaging spec PKG-014 — Owner: Eng, Due: 5 days

**Preventive Action:**
• Implement Supplier Change Notification SOP — Owner: SQE, Due: 14 days
• Add protective interleaving for all metal parts — Owner: Ops, Due: 7 days

**Verification:** Audit 3 subsequent batches for recurrence — Due: 30 days`,
  checklist: `**Quality Audit Checklist: Internal QMS Audit**

**Section 1: Context & Leadership**
☐ 4.1 Organization context understood and documented
☐ 4.2 Interested parties identified
☐ 5.1 Leadership commitment demonstrated
☐ 5.2 Quality policy communicated

**Section 2: Planning**
☐ 6.1 Risks and opportunities identified
☐ 6.2 Quality objectives established and monitored
☐ 6.3 Change management process defined

**Section 3: Support**
☐ 7.1 Resources adequate and available
☐ 7.2 Competence requirements defined
☐ 7.3 Awareness training conducted
☐ 7.5 Documented information controlled

**Section 4: Operation**
☐ 8.1 Operational planning in place
☐ 8.5 Production/service provision controlled
☐ 8.7 Nonconformity outputs controlled

**Result:** ___ Conformities  ___ Nonconformities  ___ Observations`,
  defect: `**Defect Analysis Report**

**Summary:** 47 defects recorded in Q1 2026 across 3 product lines.

**Pareto Distribution:**
1. Surface scratches — 21 (45%) ⬆ Critical
2. Dimensional variation — 12 (26%)
3. Assembly errors — 8 (17%)
4. Packaging damage — 4 (9%)
5. Other — 2 (3%)

**Trend:** Surface scratches increased 35% vs Q4 2025.

**Root Cause Category (Fishbone):**
• Machine: Worn polishing wheel
• Method: Inadequate handling procedure
• Material: Supplier change (new alloy hardness)

**Recommendation:** Prioritize surface scratch CAPA — addresses 45% of defects. Replace polishing wheel (immediate) and update handling SOP (7 days).`,
  report: `**Monthly Quality Report — March 2026**

**Executive Summary**
Overall quality performance: 98.2% (target: 98.5%) — Below target by 0.3%.

**Key Metrics**
• First Pass Yield: 94.1% (↓ 1.2% MoM)
• Customer Complaints: 7 (↑ 2 vs Feb)
• On-time Delivery: 96.8%
• Cost of Poor Quality: $42,300

**Top 3 Issues**
1. Surface scratches (21 defects) — CAPA-2026-0047 initiated
2. Dimensional variation (12 defects) — SPC chart shows out-of-control
3. Late deliveries (8 instances) — Supplier delay investigation

**Improvements**
• ISO 9001 recertification audit passed
• 2 new Green Belts certified
• SPC implementation on Line 3

**Actions for April**
• Complete CAPA-2026-0047
• Implement SPC on Line 4
• Supplier quality review meeting`,
};

type Msg = { role: 'user' | 'ai'; text: string; tool?: string };

export default function AIAssistant() {
  const { t } = useI18n();
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([]);
  const [copied, setCopied] = useState<number | null>(null);

  const send = (text?: string) => {
    const content = text || input;
    if (!content.trim()) return;
    const tool = activeTool || 'general';
    const userMsg: Msg = { role: 'user', text: content };
    const aiText = sampleResponses[tool] || `I understand you're asking about: "${content}". As your QUALIO AI assistant, I can help you with ISO standards, SOPs, CAPA plans, checklists, defect analysis, and quality reports. Could you provide more specific details so I can generate a tailored response?`;
    const aiMsg: Msg = { role: 'ai', text: aiText, tool };
    setMessages((m) => [...m, userMsg, aiMsg]);
    setInput('');
  };

  const selectTool = (id: string) => {
    setActiveTool(id);
    setMessages([]);
  };

  const copyMsg = (text: string, i: number) => {
    navigator.clipboard.writeText(text);
    setCopied(i);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('ai.title')}
        subtitle={t('ai.subtitle')}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tools sidebar */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-ink-300 uppercase tracking-wider px-1">{t('ai.toolsLabel')}</h3>
          {tools.map((tool) => {
            const Icon = tool.icon;
            const active = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => selectTool(tool.id)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all text-left ${
                  active ? 'glass-strong border-space-400/40' : 'glass hover:bg-white/5'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center shrink-0`}>
                  <Icon size={17} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white">{tool.title}</p>
                  <p className="text-xs text-ink-400 truncate">{tool.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Chat area */}
        <div className="lg:col-span-3">
          <Card className="flex flex-col h-[calc(100vh-220px)] min-h-[500px]">
            {/* Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-white/5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-white flex items-center gap-2">
                  QUALIO AI
                  <Badge color="aqua">Beta</Badge>
                </p>
                <p className="text-xs text-ink-400">
                  {activeTool ? tools.find((tl) => tl.id === activeTool)?.title : t('ai.generalAssistant')}
                </p>
              </div>
              <Sparkles size={18} className="ml-auto text-aqua-400 animate-pulse" />
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-space-500/20 to-aqua-500/20 flex items-center justify-center mb-4">
                    <Sparkles size={28} className="text-aqua-400" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white mb-1">
                    {activeTool ? `${t('ai.readyPrefix')} ${tools.find((tl) => tl.id === activeTool)?.title}` : t('ai.howCanIHelp')}
                  </h3>
                  <p className="text-sm text-ink-400 max-w-sm">
                    {activeTool ? t('ai.describeNeed') : t('ai.selectTool')}
                  </p>
                </div>
              ) : (
                messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] ${m.role === 'user' ? '' : 'w-full'}`}>
                      {m.role === 'ai' && (
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center">
                            <Bot size={13} className="text-white" />
                          </div>
                          <span className="text-xs text-ink-400">QUALIO AI</span>
                          <button
                            onClick={() => copyMsg(m.text, i)}
                            className="ml-auto text-ink-500 hover:text-white transition-colors"
                          >
                            {copied === i ? <Check size={14} className="text-aqua-400" /> : <Copy size={14} />}
                          </button>
                        </div>
                      )}
                      <div className={`px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap ${
                        m.role === 'user'
                          ? 'bg-space-500/30 text-white rounded-tr-md'
                          : 'glass text-ink-100 rounded-tl-md'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Input */}
            <div className="pt-4 border-t border-white/5">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()}
                  placeholder={activeTool ? t('ai.describePlaceholder').replace('{tool}', tools.find((tl) => tl.id === activeTool)?.title || '') : t('ai.askPlaceholder')}
                  className="input-field flex-1"
                />
                <button onClick={() => send()} className="btn-primary px-5">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
