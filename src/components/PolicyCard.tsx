/** Excerpt of lib/domain/feature_policy.dart from the Homeledger repository. */
export default function PolicyCard({ compact = false }: { compact?: boolean }) {
  const k = 'text-[#e3a37a]';
  const t = 'text-[#9cc7e8]';
  const c = 'text-white/60';
  return (
    <figure className="w-full min-w-0 max-w-[560px] overflow-hidden rounded-xl border border-white/10 bg-[#0b0c0f] font-mono text-[12px] leading-[1.7] text-[#d9d6cf] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
      <div className="border-b border-white/10 px-4 py-2.5 text-[11px] text-white/60">lib/domain/feature_policy.dart</div>
      <pre className="overflow-x-auto px-4 py-4">
        <code>
          <span className={c}>{'/// Every lock check in the UI MUST go through [canUse].\n'}</span>
          <span className={c}>{'/// No screen may check the plan or subscription directly.\n'}</span>
          <span className={t}>FeatureAccess</span> canUse({'\n'}
          {'  '}<span className={t}>Feature</span> feature,{'\n'}
          {'  '}<span className={t}>EntitlementState</span> entitlement,{'\n'}
          {'  '}<span className={t}>DateTime</span> now,{'\n'}
          {') {\n'}
          {'  '}<span className={k}>switch</span> (feature) {'{\n'}
          {'    '}<span className={k}>case</span> Feature.logging:{'\n'}
          {'    '}<span className={k}>case</span> Feature.progress:{'\n'}
          {'    '}<span className={k}>case</span> Feature.backup:{'\n'}
          {'      '}<span className={k}>return</span> FeatureAccess.allowed;{'\n'}
          {'    '}<span className={k}>case</span> Feature.exportPdf:{'\n'}
          {'    '}<span className={k}>case</span> Feature.scanSample:{'\n'}
          {'      '}<span className={k}>final</span> paid = isPaid(now, entitlement.paidUntil,{'\n'}
          {'          '}entitlement.lastVerifiedAt);{'\n'}
          {'      '}<span className={c}>{'// …plan check, then allowed or locked\n'}</span>
          {'  }\n}'}
        </code>
      </pre>
      <figcaption className={`border-t border-white/10 px-4 py-2.5 text-[11px] text-white/60 ${compact ? 'hidden' : ''}`}>
        Abridged from the repository · free features listed in part
      </figcaption>
    </figure>
  );
}
