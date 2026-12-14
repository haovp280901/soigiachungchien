import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Check,
  ChevronRight,
  Compass,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../config';
import { ACADEMY_STAGES } from '../data/mockData';

interface AcademySectionProps {
  onOpenArticle: (articleId: string) => void;
  onOpenCoachingModal: () => void;
}

export function AcademySection({
  onOpenArticle,
  onOpenCoachingModal,
}: AcademySectionProps) {
  const [activeStageId, setActiveStageId] = useState<string>(ACADEMY_STAGES[0].id);
  const activeStage =
    ACADEMY_STAGES.find((stage) => stage.id === activeStageId) || ACADEMY_STAGES[0];

  return (
    <section id="academy" aria-label="Trung tâm Kiến thức và Coaching 1-1" className="bg-white">
      {/* PART 1: Thư viện Kiến thức Chuyên sâu (4-Stage Learning Roadmap) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b-2 border-[#0A0A0A]">
          <div>
            <div className="text-[12px] font-bold tracking-wider uppercase text-[#5B376B]">
              Stock Wolf Academy
            </div>
            <h2 className="mt-1 font-serif text-[26px] sm:text-[32px] font-black tracking-tight text-[#0A0A0A]">
              Thư viện Kiến thức Chuyên sâu theo Lộ trình
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-xl">
            Hệ thống hóa từ nền tảng thị trường đến phân tích vĩ mô, định giá doanh nghiệp và quản trị rủi ro theo chuẩn tư duy quỹ đầu tư.
          </p>
        </div>

        {/* Progressive 4-Step Track Selector */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E4E8] divide-y sm:divide-y-0 sm:divide-x divide-[#E2E4E8]">
          {ACADEMY_STAGES.map((stage, idx) => {
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`text-left p-5 transition-colors cursor-pointer relative flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-white hover:bg-[#F4F5F7] text-[#0A0A0A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? 'text-[#C7A6D9]' : 'text-[#5B376B]'
                      }`}
                    >
                      CHẶNG {stage.stepNumber}
                    </span>
                    {idx < ACADEMY_STAGES.length - 1 && (
                      <ChevronRight
                        className={`w-4 h-4 hidden lg:block ${
                          isActive ? 'text-zinc-500' : 'text-zinc-300'
                        }`}
                      />
                    )}
                  </div>
                  <h3 className="mt-2 font-serif text-[17px] font-bold leading-snug">
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isActive ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {stage.subtitle}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 border-t text-[11.5px] font-mono ${
                    isActive
                      ? 'border-zinc-800 text-zinc-400'
                      : 'border-[#E2E4E8] text-zinc-500'
                  }`}
                >
                  {stage.level} · {stage.focusMetrics}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Syllabus & Readable Briefings */}
        <div className="mt-6 bg-[#F4F5F7] border border-[#E2E4E8] p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B376B]">
              Lộ trình {activeStage.stepNumber} · {activeStage.level}
            </div>
            <h3 className="mt-2 font-serif text-[22px] font-bold text-[#0A0A0A]">
              {activeStage.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              {activeStage.description}
            </p>
            <div className="mt-5 pt-5 border-t border-[#E2E4E8] flex items-center gap-2 text-xs text-zinc-600">
              <BookOpenCheck className="w-4 h-4 text-[#5B376B] shrink-0" />
              <span>Nhấn vào từng bài giảng bên phải để mở tài liệu đọc chuyên sâu ngay trên trang.</span>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E2E4E8] bg-white border border-[#E2E4E8]">
            {activeStage.lessons.map((lesson) => (
              <div
                key={lesson.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFAFB] transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="font-mono font-bold text-[#5B376B]">
                      Học phần {lesson.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.duration}</span>
                  </div>
                  <h4 className="mt-1 font-serif text-[16px] font-bold text-[#0A0A0A] leading-snug">
                    {lesson.title}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
                    {lesson.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenArticle(lesson.articleId)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-[#0A0A0A] hover:text-white bg-white hover:bg-[#5B376B] border border-[#0A0A0A] hover:border-[#5B376B] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Mở giáo trình</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PART 2: Exclusive Coaching 1-1 Section — Obsidian Black + Wolf Royal Purple Light Band */}
      <div
        id="coaching"
        className="relative overflow-hidden bg-[#0A0A0A] text-white border-y border-zinc-800"
      >
        {/* Subtle royal purple light band from brand palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(65% 85% at 85% 20%, rgba(91, 55, 107, 0.45) 0%, rgba(91, 55, 107, 0.12) 45%, rgba(10, 10, 10, 0) 75%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0A0A0A] via-[#5B376B] to-[#0A0A0A]"
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#C7A6D9]">
                Chương trình Đào tạo Đặc quyền · Số lượng giới hạn mỗi quý
              </div>
              <h2 className="mt-3 font-serif text-[28px] sm:text-[38px] font-black leading-[1.18] tracking-tight text-white">
                Coaching 1-1 Độc quyền cùng Sói Già Chứng Khoán
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-300 max-w-2xl">
                Không dạy lý thuyết sách giáo khoa đại trà. Chương trình thiết kế riêng theo quy mô vốn, khẩu vị rủi ro và quỹ thời gian thực tế của từng nhà đầu tư để hình thành phương pháp đầu tư độc lập trọn đời.
              </p>

              {/* 3 Core Coaching Pillars */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-white/[0.04] border border-zinc-800">
                  <Compass className="w-5 h-5 text-[#C7A6D9]" />
                  <h3 className="mt-3 text-sm font-bold text-white">
                    Xây dựng Hệ thống Đầu tư Cá nhân
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Kèm cặp 1-1 thiết lập bộ tiêu chí lọc cổ phiếu, điểm mua – điểm bán và quy tắc kỷ luật phù hợp phong cách riêng.
                  </p>
                </div>

                <div className="p-4 bg-white/[0.04] border border-zinc-800">
                  <ShieldCheck className="w-5 h-5 text-[#C7A6D9]" />
                  <h3 className="mt-3 text-sm font-bold text-white">
                    Cơ cấu Danh mục Thực chiến
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Rà soát trực tiếp danh mục hiện tại, xử lý các vị thế kẹt vốn và tái phân bổ tỷ trọng Core – Satellite tối ưu.
                  </p>
                </div>

                <div className="p-4 bg-white/[0.04] border border-zinc-800">
                  <TrendingUp className="w-5 h-5 text-[#C7A6D9]" />
                  <h3 className="mt-3 text-sm font-bold text-white">
                    Đọc vị Dòng tiền Tổ chức
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Thực hành kết hợp chu kỳ vĩ mô với hành vi giá – khối lượng để nhận diện sớm pha tích lũy và phân phối.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Action Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#121215] border border-[#5B376B]/60 p-6 sm:p-8">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#C7A6D9]">
                  Lộ trình kèm cặp 8 tuần thực chiến
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold text-white">
                  Quyền lợi học viên Coaching 1-1
                </h3>

                <ul className="mt-5 space-y-3 text-sm text-zinc-200">
                  {[
                    '8 buổi làm việc trực tiếp 1-1 cùng Mentor (trực tuyến hoặc trực tiếp)',
                    'Chẩn đoán & tái cơ cấu toàn bộ danh mục chứng khoán hiện hữu',
                    'Bộ file Excel mô hình định giá doanh nghiệp & nhật ký quản trị vốn',
                    'Đồng hành 6 tháng trong nhóm thảo luận riêng & cập nhật báo cáo vĩ mô sớm',
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#C7A6D9] shrink-0 mt-0.5" />
                      <span className="leading-snug">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 space-y-3">
                  <button
                    type="button"
                    onClick={onOpenCoachingModal}
                    className="w-full h-12 px-5 inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#5B376B] hover:bg-[#482A55] rounded-sm transition-colors cursor-pointer"
                  >
                    <span>Đăng ký tư vấn lộ trình 1-1</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={SOCIAL_LINKS.zaloPersonalCoaching.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 px-5 inline-flex items-center justify-center gap-2 text-xs font-semibold text-zinc-200 hover:text-white border border-zinc-700 hover:border-zinc-500 rounded-sm transition-colors"
                  >
                    <span>Trao đổi nhanh qua Zalo cá nhân</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
