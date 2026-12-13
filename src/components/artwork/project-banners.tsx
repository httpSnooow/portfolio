import type { ProjectBannerKey } from '@/data/resume';
import { cn } from '@/lib/utils';

interface ProjectBannerProps {
  banner: ProjectBannerKey;
  title: string;
  className?: string;
}

export function ProjectBanner({ banner, title, className }: ProjectBannerProps) {
  const svgClass = cn(
    'aspect-[5/2] w-full select-none border-b border-border bg-surface/60 transition-transform duration-300 group-hover:scale-[1.015]',
    className
  );

  switch (banner) {
    case 'chess-multiplayer-api':
      return (
        <svg
          viewBox="0 0 400 160"
          className={svgClass}
          role="img"
          aria-label={`${title} architecture schematic`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="grad-chess" cx="18%" cy="15%" r="70%">
              <stop offset="0%" stopColor="var(--accent-iris)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="160" fill="var(--card)" />
          <rect width="400" height="160" fill="url(#grad-chess)" />

          {/* Window chrome */}
          <circle cx="18" cy="16" r="3" fill="var(--accent-rose)" opacity="0.85" />
          <circle cx="29" cy="16" r="3" fill="var(--accent-gold)" opacity="0.85" />
          <circle cx="40" cy="16" r="3" fill="var(--accent-foam)" opacity="0.85" />
          <text
            x="382"
            y="19"
            textAnchor="end"
            fill="var(--accent-iris)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fontWeight="600"
          >
            ws://stomp · real-time
          </text>
          <line x1="0" y1="30" x2="400" y2="30" stroke="var(--border)" strokeWidth="1" />

          {/* Mini chessboard grid on left */}
          <g transform="translate(26 48)">
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={col * 20}
                  y={row * 20}
                  width="20"
                  height="20"
                  fill={(row + col) % 2 === 0 ? 'var(--surface)' : 'var(--accent-iris)'}
                  fillOpacity={(row + col) % 2 === 0 ? 1 : 0.22}
                />
              ))
            )}
            <rect
              width="80"
              height="80"
              rx="4"
              fill="none"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            <circle cx="30" cy="50" r="5" fill="var(--accent-iris)" />
            <circle cx="50" cy="30" r="5" fill="var(--accent-foam)" />
            <path
              d="M34 46L46 34"
              stroke="var(--accent-gold)"
              strokeWidth="1.6"
              strokeDasharray="3 2"
            />
          </g>

          {/* State machine & async pipeline nodes */}
          <g transform="translate(132 48)">
            <rect
              x="0"
              y="0"
              width="110"
              height="34"
              rx="6"
              fill="var(--surface)"
              stroke="var(--border)"
            />
            <text
              x="55"
              y="15"
              textAnchor="middle"
              fill="var(--foreground)"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fontWeight="600"
            >
              FEN Engine
            </text>
            <text
              x="55"
              y="27"
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontFamily="var(--font-mono)"
              fontSize="8.5"
            >
              JWT · Validation
            </text>

            <rect
              x="0"
              y="46"
              width="110"
              height="34"
              rx="6"
              fill="var(--surface)"
              stroke="var(--border)"
            />
            <text
              x="55"
              y="61"
              textAnchor="middle"
              fill="var(--foreground)"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fontWeight="600"
            >
              @Scheduled
            </text>
            <text
              x="55"
              y="73"
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontFamily="var(--font-mono)"
              fontSize="8.5"
            >
              Async Clock Lock
            </text>

            <line x1="110" y1="17" x2="136" y2="38" stroke="var(--accent-iris)" strokeWidth="1.4" />
            <line x1="110" y1="63" x2="136" y2="42" stroke="var(--accent-foam)" strokeWidth="1.4" />

            <rect
              x="136"
              y="18"
              width="106"
              height="44"
              rx="6"
              fill="var(--surface)"
              stroke="var(--accent-iris)"
              strokeOpacity="0.45"
            />
            <text
              x="189"
              y="37"
              textAnchor="middle"
              fill="var(--accent-foam)"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fontWeight="600"
            >
              Groq LLaMA
            </text>
            <text
              x="189"
              y="51"
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontFamily="var(--font-mono)"
              fontSize="8.5"
            >
              Post-Match AI
            </text>
          </g>
        </svg>
      );

    case 'bird-tracker-monorepo':
      return (
        <svg
          viewBox="0 0 400 160"
          className={svgClass}
          role="img"
          aria-label={`${title} hexagonal architecture schematic`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="grad-bird" cx="80%" cy="20%" r="70%">
              <stop offset="0%" stopColor="var(--accent-foam)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="160" fill="var(--card)" />
          <rect width="400" height="160" fill="url(#grad-bird)" />

          <circle cx="18" cy="16" r="3" fill="var(--accent-rose)" opacity="0.85" />
          <circle cx="29" cy="16" r="3" fill="var(--accent-gold)" opacity="0.85" />
          <circle cx="40" cy="16" r="3" fill="var(--accent-foam)" opacity="0.85" />
          <text
            x="382"
            y="19"
            textAnchor="end"
            fill="var(--accent-foam)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fontWeight="600"
          >
            hexagonal · ddd · turbo
          </text>
          <line x1="0" y1="30" x2="400" y2="30" stroke="var(--border)" strokeWidth="1" />

          {/* Left adapter */}
          <rect x="24" y="64" width="84" height="44" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <text x="66" y="83" textAnchor="middle" fill="var(--foreground)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            HTTP / UI
          </text>
          <text x="66" y="97" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="8.5">
            In Adapters
          </text>

          {/* Connecting lines */}
          <line x1="108" y1="86" x2="146" y2="86" stroke="var(--accent-foam)" strokeWidth="1.5" />
          <line x1="254" y1="86" x2="292" y2="86" stroke="var(--accent-iris)" strokeWidth="1.5" />

          {/* Concentric Hexagon Core */}
          <polygon
            points="200,44 252,66 252,110 200,132 148,110 148,66"
            fill="var(--surface)"
            stroke="var(--accent-foam)"
            strokeWidth="1.6"
          />
          <polygon
            points="200,56 238,73 238,103 200,120 162,103 162,73"
            fill="var(--card)"
            stroke="var(--accent-iris)"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <text x="200" y="85" textAnchor="middle" fill="var(--foreground)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
            DOMAIN
          </text>
          <text x="200" y="99" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="8.5">
            Ports &amp; Core
          </text>

          {/* Right adapter */}
          <rect x="292" y="64" width="84" height="44" rx="6" fill="var(--surface)" stroke="var(--border)" />
          <text x="334" y="83" textAnchor="middle" fill="var(--foreground)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            Repos / DB
          </text>
          <text x="334" y="97" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="8.5">
            Out Adapters
          </text>
        </svg>
      );

    case 'java-framework-orm':
      return (
        <svg
          viewBox="0 0 400 160"
          className={svgClass}
          role="img"
          aria-label={`${title} persistence architecture schematic`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="grad-orm" cx="50%" cy="10%" r="75%">
              <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="160" fill="var(--card)" />
          <rect width="400" height="160" fill="url(#grad-orm)" />

          <circle cx="18" cy="16" r="3" fill="var(--accent-rose)" opacity="0.85" />
          <circle cx="29" cy="16" r="3" fill="var(--accent-gold)" opacity="0.85" />
          <circle cx="40" cy="16" r="3" fill="var(--accent-foam)" opacity="0.85" />
          <text
            x="382"
            y="19"
            textAnchor="end"
            fill="var(--accent-iris)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fontWeight="600"
          >
            pure-java · acid · gof
          </text>
          <line x1="0" y1="30" x2="400" y2="30" stroke="var(--border)" strokeWidth="1" />

          {/* 3-stage ORM persistence pipeline */}
          <g transform="translate(24 54)">
            <rect x="0" y="6" width="96" height="58" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="48" y="28" textAnchor="middle" fill="var(--foreground)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
              XML Entity
            </text>
            <text x="48" y="44" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="8.5">
              State Pattern
            </text>
            <text x="48" y="56" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="8">
              Dirty Check
            </text>

            <line x1="96" y1="35" x2="124" y2="35" stroke="var(--accent-iris)" strokeWidth="1.5" />

            <rect
              x="124"
              y="0"
              width="108"
              height="70"
              rx="6"
              fill="var(--surface)"
              stroke="var(--accent-iris)"
              strokeOpacity="0.5"
            />
            <text x="178" y="25" textAnchor="middle" fill="var(--accent-iris)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              Unit of Work
            </text>
            <text x="178" y="41" textAnchor="middle" fill="var(--foreground)" fontFamily="var(--font-mono)" fontSize="8.5">
              Identity Map
            </text>
            <text x="178" y="56" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="8">
              Command · Factory
            </text>

            <line x1="232" y1="35" x2="260" y2="35" stroke="var(--accent-foam)" strokeWidth="1.5" />

            <rect x="260" y="6" width="92" height="58" rx="6" fill="var(--surface)" stroke="var(--border)" />
            <text x="306" y="28" textAnchor="middle" fill="var(--accent-foam)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
              PostgreSQL
            </text>
            <text x="306" y="44" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="8.5">
              JDBC Driver
            </text>
            <text x="306" y="56" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="8">
              ACID Commit
            </text>
          </g>
        </svg>
      );

    case 'java-multithread-chat-socket':
      return (
        <svg
          viewBox="0 0 400 160"
          className={svgClass}
          role="img"
          aria-label={`${title} concurrency architecture schematic`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="grad-chat" cx="20%" cy="80%" r="75%">
              <stop offset="0%" stopColor="var(--accent-iris)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="160" fill="var(--card)" />
          <rect width="400" height="160" fill="url(#grad-chat)" />

          <circle cx="18" cy="16" r="3" fill="var(--accent-rose)" opacity="0.85" />
          <circle cx="29" cy="16" r="3" fill="var(--accent-gold)" opacity="0.85" />
          <circle cx="40" cy="16" r="3" fill="var(--accent-foam)" opacity="0.85" />
          <text
            x="382"
            y="19"
            textAnchor="end"
            fill="var(--accent-foam)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fontWeight="600"
          >
            tcp-sockets · thread-pool
          </text>
          <line x1="0" y1="30" x2="400" y2="30" stroke="var(--border)" strokeWidth="1" />

          {/* Client nodes on left */}
          {[48, 84, 120].map((y, idx) => (
            <g key={y}>
              <rect
                x="26"
                y={y - 11}
                width="74"
                height="22"
                rx="5"
                fill="var(--surface)"
                stroke="var(--border)"
              />
              <text
                x="63"
                y={y + 3}
                textAnchor="middle"
                fill="var(--foreground)"
                fontFamily="var(--font-mono)"
                fontSize="9"
              >
                Client #{idx + 1}
              </text>
              <line
                x1="100"
                y1={y}
                x2="152"
                y2="84"
                stroke="var(--accent-foam)"
                strokeWidth="1.3"
                strokeDasharray="3 2"
              />
            </g>
          ))}

          {/* Central TCP Dispatcher */}
          <rect
            x="152"
            y="50"
            width="104"
            height="68"
            rx="7"
            fill="var(--surface)"
            stroke="var(--accent-iris)"
            strokeOpacity="0.5"
          />
          <text
            x="204"
            y="76"
            textAnchor="middle"
            fill="var(--accent-iris)"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fontWeight="700"
          >
            TCP Server
          </text>
          <text
            x="204"
            y="92"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontFamily="var(--font-mono)"
            fontSize="8.5"
          >
            ExecutorService
          </text>
          <text
            x="204"
            y="106"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontFamily="var(--font-mono)"
            fontSize="8"
          >
            Sync State Lock
          </text>

          {/* Worker thread lanes on right */}
          {[56, 84, 112].map((y, idx) => (
            <g key={y}>
              <line x1="256" y1="84" x2="290" y2={y} stroke="var(--accent-iris)" strokeWidth="1.3" />
              <rect
                x="290"
                y={y - 10}
                width="84"
                height="20"
                rx="5"
                fill="var(--surface)"
                stroke="var(--border)"
              />
              <circle cx="302" cy={y} r="2.8" fill={idx === 1 ? 'var(--accent-gold)' : 'var(--accent-foam)'} />
              <text
                x="336"
                y={y + 3}
                textAnchor="middle"
                fill="var(--foreground)"
                fontFamily="var(--font-mono)"
                fontSize="8.5"
              >
                Worker T{idx + 1}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}
