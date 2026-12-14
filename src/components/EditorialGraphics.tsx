import type { GraphicVariant } from '../data/mockData';

interface EditorialGraphicProps {
  variant: GraphicVariant;
  className?: string;
  compact?: boolean;
}

/**
 * Đồ họa dữ liệu tài chính chuẩn Bloomberg Editorial (Vector SVG).
 * Không phụ thuộc nguồn ảnh ngoài, luôn sắc nét ở mọi tỷ lệ màn hình.
 */
export function EditorialGraphic({
  variant,
  className = '',
  compact = false,
}: EditorialGraphicProps) {
  switch (variant) {
    case 'macro-liquidity':
      return (
        <div
          className={`relative w-full overflow-hidden bg-[#0E0E11] text-white select-none ${className}`}
        >
          <svg
            viewBox="0 0 640 360"
            className="w-full h-full object-cover block"
            role="img"
            aria-label="Biểu đồ tương quan tăng trưởng tín dụng và định giá VN-INDEX"
          >
            <defs>
              <linearGradient id="wolfAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5B376B" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#5B376B" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="upLineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9E7BB5" />
                <stop offset="100%" stopColor="#E4D4EC" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill="#0E0E11" />
            {/* Institutional horizontal gridlines */}
            {[72, 132, 192, 252, 312].map((y) => (
              <line
                key={y}
                x1="36"
                y1={y}
                x2="604"
                y2={y}
                stroke="#23232A"
                strokeWidth="1"
              />
            ))}
            {/* Vertical cycle markers */}
            {[150, 295, 440, 560].map((x) => (
              <line
                key={x}
                x1={x}
                y1="56"
                x2={x}
                y2="312"
                stroke="#1C1C22"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            ))}
            {/* Volume / Credit bars */}
            {[
              { x: 56, h: 48 },
              { x: 96, h: 64 },
              { x: 136, h: 52 },
              { x: 176, h: 78 },
              { x: 216, h: 60 },
              { x: 256, h: 86 },
              { x: 296, h: 98 },
              { x: 336, h: 82 },
              { x: 376, h: 112 },
              { x: 416, h: 104 },
              { x: 456, h: 126 },
              { x: 496, h: 138 },
              { x: 536, h: 148 },
              { x: 576, h: 162 },
            ].map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={312 - bar.h}
                width="18"
                height={bar.h}
                fill={bar.x >= 456 ? '#5B376B' : '#1E1E26'}
                opacity={bar.x >= 456 ? 0.9 : 0.85}
              />
            ))}
            {/* Area under VN-INDEX curve */}
            <path
              d="M 48 258 C 110 248, 145 270, 200 232 C 250 198, 290 218, 345 178 C 400 138, 445 154, 498 112 C 538 82, 568 88, 598 68 L 598 312 L 48 312 Z"
              fill="url(#wolfAreaGrad)"
            />
            {/* Primary price curve */}
            <path
              d="M 48 258 C 110 248, 145 270, 200 232 C 250 198, 290 218, 345 178 C 400 138, 445 154, 498 112 C 538 82, 568 88, 598 68"
              fill="none"
              stroke="url(#upLineGrad)"
              strokeWidth="3"
            />
            {/* Secondary benchmark dashed curve */}
            <path
              d="M 48 282 C 130 274, 210 250, 300 236 C 390 222, 490 176, 598 148"
              fill="none"
              stroke="#00875A"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            {/* Highlight node */}
            <circle cx="598" cy="68" r="5.5" fill="#FFFFFF" stroke="#5B376B" strokeWidth="3" />
            {/* Minimal institutional axis labels */}
            {!compact && (
              <>
                <text x="36" y="34" fill="#A1A1AA" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  STOCK WOLF MACRO DESK · TÍN DỤNG &amp; VN-INDEX (2021–2026)
                </text>
                <text x="502" y="34" fill="#00A86B" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  P/E FWD 12.1x
                </text>
                <text x="48" y="336" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  2022
                </text>
                <text x="198" y="336" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  2023
                </text>
                <text x="348" y="336" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  2024
                </text>
                <text x="498" y="336" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  2025
                </text>
                <text x="568" y="336" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  2026E
                </text>
              </>
            )}
          </svg>
        </div>
      );

    case 'steel-cycle':
      return (
        <div className={`relative w-full overflow-hidden bg-[#131418] text-white select-none ${className}`}>
          <svg viewBox="0 0 480 270" className="w-full h-full object-cover block" role="img" aria-label="Biểu đồ chu kỳ thép HRC và biên lợi nhuận">
            <rect width="480" height="270" fill="#131418" />
            {[54, 108, 162, 216].map((y) => (
              <line key={y} x1="28" y1={y} x2="452" y2={y} stroke="#23252D" strokeWidth="1" />
            ))}
            {/* Spread band */}
            <path
              d="M 36 184 L 110 166 L 185 174 L 260 138 L 340 118 L 444 82 L 444 156 L 340 174 L 260 188 L 185 204 L 110 198 L 36 212 Z"
              fill="#5B376B"
              opacity="0.38"
            />
            <polyline
              points="36,184 110,166 185,174 260,138 340,118 444,82"
              fill="none"
              stroke="#E9D8F2"
              strokeWidth="2.5"
            />
            <polyline
              points="36,212 110,198 185,204 260,188 340,174 444,156"
              fill="none"
              stroke="#71717A"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <circle cx="444" cy="82" r="4.5" fill="#00875A" stroke="#FFFFFF" strokeWidth="2" />
            {!compact && (
              <>
                <text x="28" y="30" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  HPG · BIÊN LỢI NHUẬN HRC &amp; DUNG QUẤT 2
                </text>
                <text x="364" y="30" fill="#00A86B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  +210 bps
                </text>
                <text x="28" y="246" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  Q1/24 — Q4/26E · SPREAD HRC / QUẶNG SẮT
                </text>
              </>
            )}
          </svg>
        </div>
      );

    case 'tech-ai-export':
      return (
        <div className={`relative w-full overflow-hidden bg-[#121017] text-white select-none ${className}`}>
          <svg viewBox="0 0 480 270" className="w-full h-full object-cover block" role="img" aria-label="Biểu đồ tăng trưởng doanh thu phần mềm và AI">
            <rect width="480" height="270" fill="#121017" />
            {[60, 115, 170, 225].map((y) => (
              <line key={y} x1="28" y1={y} x2="452" y2={y} stroke="#262033" strokeWidth="1" />
            ))}
            {[
              { x: 52, base: 68, ai: 14, yr: '22' },
              { x: 126, base: 86, ai: 24, yr: '23' },
              { x: 200, base: 104, ai: 36, yr: '24' },
              { x: 274, base: 118, ai: 54, yr: '25' },
              { x: 348, base: 132, ai: 72, yr: '26E' },
            ].map((b) => (
              <g key={b.yr}>
                <rect x={b.x} y={225 - b.base} width="44" height={b.base} fill="#2A2438" />
                <rect x={b.x} y={225 - b.base - b.ai} width="44" height={b.ai} fill="#5B376B" />
                {!compact && (
                  <text
                    x={b.x + 12}
                    y="246"
                    fill="#A1A1AA"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {b.yr}
                  </text>
                )}
              </g>
            ))}
            <polyline
              points="74,143 148,115 222,85 296,53 370,21"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {!compact && (
              <>
                <text x="28" y="30" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  FPT · DOANH THU GLOBAL IT &amp; AI FACTORY
                </text>
                <text x="382" y="30" fill="#D8B4FE" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  CAGR 22%
                </text>
              </>
            )}
          </svg>
        </div>
      );

    case 'retail-recovery':
      return (
        <div className={`relative w-full overflow-hidden bg-[#F4F5F7] text-[#0A0A0A] select-none ${className}`}>
          <svg viewBox="0 0 480 270" className="w-full h-full object-cover block" role="img" aria-label="Biểu đồ phục hồi biên lợi nhuận bán lẻ MWG">
            <rect width="480" height="270" fill="#F4F5F7" />
            {[58, 110, 162, 214].map((y) => (
              <line key={y} x1="28" y1={y} x2="452" y2={y} stroke="#E2E4E8" strokeWidth="1" />
            ))}
            {/* Breakeven baseline */}
            <line x1="28" y1="162" x2="452" y2="162" stroke="#5B376B" strokeWidth="1.5" strokeDasharray="5 4" />
            <path
              d="M 40 202 C 110 198, 165 186, 224 162 C 288 136, 355 102, 444 68"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth="3"
            />
            <circle cx="224" cy="162" r="5" fill="#5B376B" />
            <circle cx="444" cy="68" r="5" fill="#00875A" />
            {!compact && (
              <>
                <text x="28" y="30" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  MWG · ĐIỂM HÒA VỐN BÁCH HÓA XANH (SOTP)
                </text>
                <text x="234" y="152" fill="#5B376B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  BREAKEVEN
                </text>
                <text x="358" y="64" fill="#00875A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  2.1 TỶ / CH
                </text>
              </>
            )}
          </svg>
        </div>
      );

    case 'bank-nim':
      return (
        <div className={`relative w-full overflow-hidden bg-[#111215] text-white select-none ${className}`}>
          <svg viewBox="0 0 480 270" className="w-full h-full object-cover block" role="img" aria-label="Ma trận ROE và bao phủ nợ xấu ngành ngân hàng">
            <rect width="480" height="270" fill="#111215" />
            {[60, 115, 170, 225].map((y) => (
              <line key={y} x1="36" y1={y} x2="448" y2={y} stroke="#23252C" strokeWidth="1" />
            ))}
            {[130, 235, 340].map((x) => (
              <line key={x} x1={x} y1="45" x2={x} y2="225" stroke="#23252C" strokeWidth="1" />
            ))}
            {/* Scatter points for institutional banks */}
            <circle cx="380" cy="86" r="16" fill="#5B376B" opacity="0.88" />
            <circle cx="308" cy="96" r="13" fill="#00875A" opacity="0.85" />
            <circle cx="215" cy="148" r="9" fill="#52525B" opacity="0.7" />
            <circle cx="152" cy="184" r="8" fill="#52525B" opacity="0.6" />
            <circle cx="268" cy="134" r="10" fill="#71717A" opacity="0.7" />
            {!compact && (
              <>
                <text x="36" y="28" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  BANKING DESK · MA TRẬN ROE VS. BAO PHỦ NỢ XẤU
                </text>
                <text x="366" y="90" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  VCB
                </text>
                <text x="296" y="100" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  ACB
                </text>
                <text x="36" y="248" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  TRỤC X: LLR (%) · TRỤC Y: ROE (%)
                </text>
              </>
            )}
          </svg>
        </div>
      );

    case 'brokerage-flow':
      return (
        <div className={`relative w-full overflow-hidden bg-[#15121A] text-white select-none ${className}`}>
          <svg viewBox="0 0 480 270" className="w-full h-full object-cover block" role="img" aria-label="Biểu đồ thanh khoản và dư nợ margin ngành chứng khoán">
            <rect width="480" height="270" fill="#15121A" />
            {[56, 112, 168, 224].map((y) => (
              <line key={y} x1="28" y1={y} x2="452" y2={y} stroke="#282233" strokeWidth="1" />
            ))}
            {[
              { x: 46, h: 72 },
              { x: 82, h: 88 },
              { x: 118, h: 64 },
              { x: 154, h: 98 },
              { x: 190, h: 112 },
              { x: 226, h: 94 },
              { x: 262, h: 128 },
              { x: 298, h: 142 },
              { x: 334, h: 136 },
              { x: 370, h: 156 },
              { x: 406, h: 168 },
            ].map((b, i) => (
              <rect
                key={b.x}
                x={b.x}
                y={224 - b.h}
                width="24"
                height={b.h}
                fill={i >= 7 ? '#5B376B' : '#2C2538'}
              />
            ))}
            {!compact && (
              <>
                <text x="28" y="30" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  SSI · THANH KHOẢN HOSE &amp; DƯ ĐỊA MARGIN
                </text>
                <text x="348" y="30" fill="#00A86B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  19.8K TỶ/PHIÊN
                </text>
              </>
            )}
          </svg>
        </div>
      );

    case 'fx-corridor':
    case 'public-capex':
    case 'risk-matrix':
    default:
      return (
        <div className={`relative w-full overflow-hidden bg-[#F4F5F7] text-[#0A0A0A] select-none ${className}`}>
          <svg viewBox="0 0 480 270" className="w-full h-full object-cover block" role="img" aria-label="Biểu đồ quản trị rủi ro và phân bổ danh mục 4 tầng vốn">
            <rect width="480" height="270" fill="#F4F5F7" />
            {[56, 112, 168, 224].map((y) => (
              <line key={y} x1="28" y1={y} x2="452" y2={y} stroke="#E2E4E8" strokeWidth="1" />
            ))}
            <rect x="44" y="72" width="176" height="140" fill="#0A0A0A" />
            <rect x="228" y="72" width="112" height="140" fill="#5B376B" />
            <rect x="348" y="72" width="88" height="72" fill="#D4D4D8" />
            <rect x="348" y="152" width="88" height="60" fill="#00875A" />
            {!compact && (
              <>
                <text x="28" y="34" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  STOCK WOLF · PHÂN BỔ 4 TẦNG VỐN &amp; R:R ≥ 3:1
                </text>
                <text x="58" y="102" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  CORE 45%
                </text>
                <text x="242" y="102" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  CYCLE 25%
                </text>
                <text x="360" y="102" fill="#18181B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  GROWTH 15%
                </text>
                <text x="360" y="186" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  CASH 15%
                </text>
              </>
            )}
          </svg>
        </div>
      );
  }
}
