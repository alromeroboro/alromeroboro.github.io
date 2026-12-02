interface LangToggleProps {
  locale: string;
  path: string;
}

/** Theme colour at a given opacity (0–100), resolved from the @theme CSS variables. */
const alpha = (color: string, pct: number) =>
  `color-mix(in oklab, ${color} ${pct}%, transparent)`;

export default function LangToggle({ locale, path }: LangToggleProps) {
  const enHref = path;
  const esHref = `/es${path === '/' ? '' : path}`;

  function handleNavigate(e: React.MouseEvent, target: 'en' | 'es') {
    e.preventDefault();
    if (target === locale) return;
    const href = target === 'en' ? enHref : esHref;
    window.location.href = href;
  }

  const activeLocale = locale as 'en' | 'es';
  const isES = activeLocale === 'es';

  const neon = 'var(--color-neon)';
  const fuchsia = 'var(--color-fuchsia)';
  const inactiveText = alpha('var(--color-muted)', 35);
  const activeColor = isES ? fuchsia : neon;
  const activeGlow = `0 0 6px ${activeColor}, 0 0 18px ${alpha(activeColor, 40)}`;
  const labelGlow = (color: string) => `0 0 8px ${color}, 0 0 20px ${alpha(color, 40)}`;
  const bracket = `1px solid ${alpha(activeColor, 53)}`;

  // 13 tick marks: every 4th is taller
  const ticks = Array.from({ length: 13 }, (_, i) => ({
    tall: i % 4 === 0,
  }));

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '3px',
        fontFamily: 'var(--font-body)',
        userSelect: 'none',
      }}
    >
      {/* Micro label */}
      <div
        style={{
          fontSize: '7px',
          letterSpacing: '0.15em',
          color: alpha('var(--color-muted)', 45),
          textTransform: 'uppercase',
        }}
      >
        LANG.SYS
      </div>

      {/* Toggle housing */}
      <div
        style={{
          position: 'relative',
          width: '106px',
          height: '26px',
          background: 'linear-gradient(180deg, var(--color-surface) 0%, var(--color-bg) 100%)',
          border: `1px solid ${alpha(activeColor, 33)}`,
          borderRadius: '2px',
          display: 'flex',
          alignItems: 'stretch',
          transition: 'border-color 0.35s',
        }}
      >
        {/* Corner L-brackets */}
        {/* Top-left */}
        <div style={{ position: 'absolute', top: 2, left: 2, width: 6, height: 6,
          borderTop: bracket, borderLeft: bracket }} />
        {/* Top-right */}
        <div style={{ position: 'absolute', top: 2, right: 2, width: 6, height: 6,
          borderTop: bracket, borderRight: bracket }} />
        {/* Bottom-left */}
        <div style={{ position: 'absolute', bottom: 2, left: 2, width: 6, height: 6,
          borderBottom: bracket, borderLeft: bracket }} />
        {/* Bottom-right */}
        <div style={{ position: 'absolute', bottom: 2, right: 2, width: 6, height: 6,
          borderBottom: bracket, borderRight: bracket }} />

        {/* Center divider hairline */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '20%',
          height: '60%',
          width: '1px',
          background: alpha('var(--color-white)', 12),
          transform: 'translateX(-50%)',
        }} />

        {/* Sliding thumb */}
        <div
          style={{
            position: 'absolute',
            top: '2px',
            bottom: '2px',
            width: 'calc(50% - 4px)',
            left: isES ? 'calc(50% + 2px)' : '2px',
            transition: 'left 0.35s cubic-bezier(0.4, 0, 0.2, 1), background 0.35s, border-color 0.35s, box-shadow 0.35s',
            background: alpha(activeColor, 13),
            border: `1px solid ${activeColor}`,
            borderRadius: '1px',
            boxShadow: `inset 0 0 6px ${alpha(activeColor, 27)}, ${activeGlow}`,
          }}
        />

        {/* EN label */}
        <a
          href={enHref}
          onClick={(e) => handleNavigate(e, 'en')}
          aria-current={locale === 'en' ? 'true' : undefined}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '9px',
            letterSpacing: '0.12em',
            fontWeight: 700,
            textDecoration: 'none',
            position: 'relative',
            zIndex: 1,
            color: !isES ? neon : inactiveText,
            textShadow: !isES ? labelGlow(neon) : 'none',
            transition: 'color 0.35s, text-shadow 0.35s',
          }}
        >
          EN
        </a>

        {/* ES label */}
        <a
          href={esHref}
          onClick={(e) => handleNavigate(e, 'es')}
          aria-current={locale === 'es' ? 'true' : undefined}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '9px',
            letterSpacing: '0.12em',
            fontWeight: 700,
            textDecoration: 'none',
            position: 'relative',
            zIndex: 1,
            color: isES ? fuchsia : inactiveText,
            textShadow: isES ? labelGlow(fuchsia) : 'none',
            transition: 'color 0.35s, text-shadow 0.35s',
          }}
        >
          ES
        </a>
      </div>

      {/* Tick marks */}
      <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-end', height: '6px' }}>
        {ticks.map((tick, i) => (
          <div
            key={i}
            style={{
              width: '1px',
              height: tick.tall ? '6px' : '3px',
              background: alpha(activeColor, 27),
              transition: 'background 0.35s',
            }}
          />
        ))}
      </div>
    </div>
  );
}
