export type ResearchCategory =
  | 'Tất cả'
  | 'Vĩ mô Việt Nam'
  | 'Định giá Doanh nghiệp'
  | 'Báo cáo Ngành'
  | 'Chiến lược Giao dịch';

export type GraphicVariant =
  | 'macro-liquidity'
  | 'steel-cycle'
  | 'retail-recovery'
  | 'tech-ai-export'
  | 'brokerage-flow'
  | 'bank-nim'
  | 'fx-corridor'
  | 'public-capex'
  | 'risk-matrix';

export interface MarketTickerItem {
  id: string;
  symbol: string;
  price: string;
  changePercent: string;
  direction: 'up' | 'down';
  unit?: string;
  note: string;
  relatedArticleId?: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  blockquote?: {
    quote: string;
    attribution: string;
  };
  dataTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ResearchCategory, 'Tất cả'>;
  macroTag?: string;
  tickers: string[];
  publishedAt: string;
  timestampShort: string;
  readTime: string;
  author: string;
  authorRole: string;
  placement: 'featured' | 'secondary' | 'macro-feed' | 'research-desk' | 'academy';
  graphic: GraphicVariant;
  graphicCaption: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export interface StockProfile {
  ticker: string;
  companyName: string;
  exchange: 'HOSE' | 'HNX';
  sector: string;
  stance: 'Tích lũy' | 'Theo dõi sát' | 'Nắm giữ chiến lược';
  referencePrice: string;
  fairValueZone: string;
  peForward: string;
  pbCurrent: string;
  roe: string;
  netProfitGrowth: string;
  thesis: string;
  catalysts: string[];
  keyRisk: string;
  updatedAt: string;
}

export interface MediaItem {
  id: string;
  platform: 'YouTube' | 'TikTok';
  title: string;
  duration: string;
  views: string;
  publishedAt: string;
  summary: string;
  chapters: { time: string; label: string }[];
  graphic: GraphicVariant;
  externalUrlKey: 'youtube' | 'tiktok';
}

export interface AcademyLesson {
  id: string;
  code: string;
  title: string;
  duration: string;
  summary: string;
  articleId: string;
}

export interface AcademyStage {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  level: string;
  focusMetrics: string;
  description: string;
  lessons: AcademyLesson[];
}

export const MARKET_TICKERS: MarketTickerItem[] = [
  {
    id: 'vnindex',
    symbol: 'VN-INDEX',
    price: '1,285.40',
    changePercent: '+0.85%',
    direction: 'up',
    note: 'Thanh khoản HOSE đạt 19,840 tỷ đồng; dòng tiền tổ chức tập trung ở nhóm Ngân hàng, Thép và Công nghệ.',
    relatedArticleId: 'featured-credit-cycle-2026',
  },
  {
    id: 'vn30',
    symbol: 'VN30',
    price: '1,342.15',
    changePercent: '+1.12%',
    direction: 'up',
    note: 'Nhóm vốn hóa lớn dẫn dắt đà tăng khi FPT, MWG và HPG đồng loạt vượt vùng tích lũy trung hạn.',
    relatedArticleId: 'equity-mwg-turnaround',
  },
  {
    id: 'sp500',
    symbol: 'S&P 500',
    price: '7,046.57',
    changePercent: '-0.45%',
    direction: 'down',
    note: 'Điều chỉnh kỹ thuật sau chuỗi tăng 5 tuần liên tiếp khi lợi suất trái phiếu Mỹ kỳ hạn 10 năm nhích nhẹ.',
    relatedArticleId: 'macro-fx-pressure',
  },
  {
    id: 'usdvnd',
    symbol: 'USD/VND',
    price: '25,420',
    changePercent: '+0.08%',
    direction: 'up',
    note: 'Tỷ giá liên ngân hàng dao động trong biên độ kiểm soát nhờ thặng dư thương mại và nguồn kiều hối ổn định.',
    relatedArticleId: 'macro-fx-pressure',
  },
  {
    id: 'sjc',
    symbol: 'Vàng SJC',
    price: '86.50',
    changePercent: '+0.50%',
    direction: 'up',
    unit: 'tr/lượng',
    note: 'Bám sát đà phục hồi của vàng thế giới trong bối cảnh các ngân hàng trung ương tiếp tục đa dạng hóa dự trữ.',
    relatedArticleId: 'macro-monetary-policy',
  },
];

export const RESEARCH_CATEGORIES: ResearchCategory[] = [
  'Tất cả',
  'Vĩ mô Việt Nam',
  'Định giá Doanh nghiệp',
  'Báo cáo Ngành',
  'Chiến lược Giao dịch',
];

export const STOCK_PROFILES: Record<string, StockProfile> = {
  MWG: {
    ticker: 'MWG',
    companyName: 'CTCP Đầu tư Thế Giới Di Động',
    exchange: 'HOSE',
    sector: 'Bán lẻ & Tiêu dùng',
    stance: 'Tích lũy',
    referencePrice: '64,800',
    fairValueZone: '74,000 – 78,500',
    peForward: '18.4x',
    pbCurrent: '3.2x',
    roe: '16.8%',
    netProfitGrowth: '+42% YoY',
    thesis:
      'Giai đoạn tái cấu trúc tốn kém nhất đã khép lại. Bách Hóa Xanh chuyển sang chu kỳ tạo dòng tiền dương bền vững theo từng cửa hàng, đóng vai trò động cơ định giá lại toàn bộ tập đoàn.',
    catalysts: [
      'Doanh thu bình quân trên cửa hàng Bách Hóa Xanh giữ vững ngưỡng trên 2.1 tỷ đồng/tháng.',
      'Biên lợi nhuận gộp mảng ICT phục hồi nhờ tối ưu chi phí vận hành và mặt bằng.',
      'Kế hoạch mở mới có chọn lọc tại khu vực miền Trung trong hai quý tới.',
    ],
    keyRisk: 'Sức mua hàng điện máy phục hồi chậm hơn kỳ vọng nếu tín dụng tiêu dùng mở rộng yếu.',
    updatedAt: 'Cập nhật 09/12/2026',
  },
  HPG: {
    ticker: 'HPG',
    companyName: 'CTCP Tập đoàn Hòa Phát',
    exchange: 'HOSE',
    sector: 'Thép & Vật liệu cơ bản',
    stance: 'Tích lũy',
    referencePrice: '28,900',
    fairValueZone: '34,500 – 37,000',
    peForward: '12.6x',
    pbCurrent: '1.6x',
    roe: '13.4%',
    netProfitGrowth: '+36% YoY',
    thesis:
      'Khu liên hợp Dung Quất 2 đi vào vận hành thương mại nâng công suất thép cuộn cán nóng (HRC) lên tầm vóc khu vực, giúp Hòa Phát hấp thụ trực tiếp chu kỳ giải ngân đầu tư công và sự ấm lên của bất động sản nội địa.',
    catalysts: [
      'Biên lợi nhuận gộp mở rộng khi giá quặng sắt và than cốc duy trì vùng nền thấp.',
      'Biện pháp phòng vệ thương mại đối với thép HRC nhập khẩu cải thiện thị phần nội địa.',
      'Sản lượng tiêu thụ thép xây dựng tăng trưởng hai chữ số qua các quý liên tiếp.',
    ],
    keyRisk: 'Áp lực xuất khẩu thép giá rẻ từ Trung Quốc kéo dài khiến giá HRC khu vực khó bứt phá nhanh.',
    updatedAt: 'Cập nhật 10/12/2026',
  },
  SSI: {
    ticker: 'SSI',
    companyName: 'CTCP Chứng khoán SSI',
    exchange: 'HOSE',
    sector: 'Dịch vụ Tài chính',
    stance: 'Theo dõi sát',
    referencePrice: '26,400',
    fairValueZone: '31,000 – 33,200',
    peForward: '14.9x',
    pbCurrent: '1.9x',
    roe: '13.1%',
    netProfitGrowth: '+24% YoY',
    thesis:
      'Lợi thế bảng cân đối lớn cùng năng lực phục vụ khách hàng định chế giúp SSI hưởng lợi trực tiếp từ câu chuyện nâng hạng thị trường FTSE và dư địa tăng trưởng dư nợ cho vay ký quỹ.',
    catalysts: [
      'Cơ chế Non-prefunding đi vào vận hành trơn tru thu hút dòng vốn quỹ thụ động nước ngoài.',
      'Mặt bằng thanh khoản thị trường duy trì trên 18,000 tỷ đồng/phiên hỗ trợ phí môi giới và margin.',
      'Quy mô vốn chủ sở hữu dẫn đầu ngành tạo biên an toàn cho hoạt động cho vay ký quỹ.',
    ],
    keyRisk: 'Cạnh tranh phí giao dịch bằng 0 kéo biên lợi nhuận mảng môi giới bán lẻ xuống thấp.',
    updatedAt: 'Cập nhật 08/12/2026',
  },
  FPT: {
    ticker: 'FPT',
    companyName: 'CTCP FPT',
    exchange: 'HOSE',
    sector: 'Công nghệ Thông tin',
    stance: 'Nắm giữ chiến lược',
    referencePrice: '142,500',
    fairValueZone: '158,000 – 165,000',
    peForward: '24.8x',
    pbCurrent: '6.4x',
    roe: '27.6%',
    netProfitGrowth: '+22% YoY',
    thesis:
      'Doanh nghiệp tăng trưởng kép hiếm hoi trên sàn HOSE sở hữu doanh thu xuất khẩu phần mềm vượt 1.5 tỷ USD, đồng thời chuyển dịch mạnh lên phân khúc chuyển đổi số AI và hạ tầng AI Factory tại Nhật Bản và Việt Nam.',
    catalysts: [
      'Giá trị hợp đồng ký mới tại thị trường Nhật Bản và APAC duy trì tăng trưởng trên 25%.',
      'Mảng giáo dục và viễn thông tạo dòng tiền mặt đều đặn tài trợ cho đầu tư R&D.',
      'Tỷ lệ doanh thu dịch vụ chuyển đổi số có biên lợi nhuận cao tiếp tục mở rộng.',
    ],
    keyRisk: 'Định giá P/E ở vùng cao lịch sử khiến cổ phiếu nhạy cảm trước các nhịp điều chỉnh của nhóm công nghệ toàn cầu.',
    updatedAt: 'Cập nhật 10/12/2026',
  },
  VCB: {
    ticker: 'VCB',
    companyName: 'Ngân hàng TMCP Ngoại thương Việt Nam',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    stance: 'Nắm giữ chiến lược',
    referencePrice: '93,200',
    fairValueZone: '104,000 – 109,000',
    peForward: '15.2x',
    pbCurrent: '2.6x',
    roe: '19.4%',
    netProfitGrowth: '+14% YoY',
    thesis:
      'Pháo đài chất lượng tài sản của hệ thống ngân hàng với tỷ lệ bao phủ nợ xấu cao nhất ngành và chi phí vốn CASA vượt trội, là điểm neo phòng thủ không thể thiếu trong danh mục định chế.',
    catalysts: [
      'Chi phí dự phòng rủi ro duy trì ở mức thấp tạo dư địa tăng trưởng lợi nhuận ổn định.',
      'Tăng trưởng tín dụng doanh nghiệp xuất nhập khẩu và FDI hồi phục rõ nét.',
      'Kế hoạch phát hành riêng lẻ củng cố hệ số an toàn vốn CAR.',
    ],
    keyRisk: 'Biên lãi ròng NIM chịu sức ép nhẹ trong môi trường cạnh tranh lãi suất cho vay doanh nghiệp tốt.',
    updatedAt: 'Cập nhật 07/12/2026',
  },
  ACB: {
    ticker: 'ACB',
    companyName: 'Ngân hàng TMCP Á Châu',
    exchange: 'HOSE',
    sector: 'Ngân hàng',
    stance: 'Tích lũy',
    referencePrice: '25,800',
    fairValueZone: '30,500 – 32,000',
    peForward: '6.8x',
    pbCurrent: '1.35x',
    roe: '21.8%',
    netProfitGrowth: '+16% YoY',
    thesis:
      'Hiệu suất sinh lời trên vốn chủ sở hữu ROE bền bỉ trên 20% với cấu trúc bảng cân đối sạch, không nắm giữ trái phiếu doanh nghiệp bất động sản rủi ro cao.',
    catalysts: [
      'Tín dụng bán lẻ và doanh nghiệp vừa và nhỏ hồi phục đồng nhịp với tiêu dùng nội địa.',
      'Chính sách cổ tức kết hợp tiền mặt và cổ phiếu duy trì sức hấp dẫn với nhà đầu tư dài hạn.',
      'Định giá P/B dưới mức trung bình 5 năm mở ra biên an toàn rõ ràng.',
    ],
    keyRisk: 'Nợ xấu nhóm khách hàng cá nhân có thể tăng cục bộ nếu thị trường nhà ở thứ cấp thanh khoản chậm.',
    updatedAt: 'Cập nhật 06/12/2026',
  },
};

export const ARTICLES: Article[] = [
  // FEATURED DEEP-DIVE (Center Column Main)
  {
    id: 'featured-credit-cycle-2026',
    slug: 'chu-ky-tin-dung-va-tai-dinh-gia-tai-san-2026',
    title:
      'Chu kỳ Tín dụng mới & Điểm xoay dòng tiền: Vì sao VN-INDEX đang đứng trước pha tái định giá tài sản thực?',
    subtitle:
      'Khi mặt bằng lãi suất thực duy trì vùng hỗ trợ tăng trưởng và giải ngân hạ tầng bước vào cao điểm, sự phân hóa lợi nhuận doanh nghiệp sẽ quyết định 80% tỷ suất sinh lời của danh mục trong 4 quý tới.',
    category: 'Vĩ mô Việt Nam',
    macroTag: 'Tiêu điểm Vĩ mô',
    tickers: ['VCB', 'HPG', 'MWG'],
    publishedAt: '10 Tháng 12, 2026',
    timestampShort: 'Hôm nay · 08:15',
    readTime: '9 phút đọc',
    author: 'Đức Minh',
    authorRole: 'Nhà sáng lập & Giám đốc Nghiên cứu STOCK WOLF',
    placement: 'featured',
    graphic: 'macro-liquidity',
    graphicCaption:
      'Hình 1 — Tương quan giữa tăng trưởng cung tiền M2, tín dụng thực và hệ số P/E dự phóng của VN-INDEX giai đoạn 2021–2026.',
    keyTakeaways: [
      'Tăng trưởng tín dụng toàn nền kinh tế đang chuyển dịch từ phòng thủ sang mở rộng có chọn lọc vào sản xuất, hạ tầng và bán lẻ.',
      'Chênh lệch lợi suất giữa kênh cổ phiếu (Earnings Yield ~8.2%) và tiền gửi tiết kiệm 12 tháng (~5.1%) tiếp tục tạo lực hút dòng tiền trung hạn.',
      'Chiến lược trọng tâm của Stock Wolf: Tập trung 70% tỷ trọng vào doanh nghiệp đầu ngành có bảng cân đối sạch và năng lực mở rộng biên lợi nhuận gộp.',
    ],
    sections: [
      {
        id: 'boi-canh-thanh-khoan',
        heading: '1. Thanh khoản hệ thống đang kể câu chuyện gì?',
        paragraphs: [
          'Nhìn lướt qua bảng điện trong hai tháng gần đây, phần lớn nhà đầu tư cá nhân vẫn mang tâm lý dè chừng trước vùng cản tâm lý 1,300 điểm của VN-INDEX. Tuy nhiên, nếu tách lớp dòng tiền và quan sát sâu hơn vào cấu trúc tăng trưởng tín dụng cùng tốc độ vòng quay tiền gửi không kỳ hạn (CASA) tại các ngân hàng thương mại hàng đầu, bức tranh vĩ mô đang dịch chuyển rõ ràng hơn rất nhiều so với những gì diễn biến giá ngắn hạn phản ánh.',
          'Khác với giai đoạn bơm thanh khoản diện rộng 2020–2021, dòng vốn của chu kỳ hiện tại mang tính kỷ luật và chọn lọc cao hơn. Tín dụng không còn chảy ồ ạt vào đầu cơ đất nền vùng ven mà đang hướng trực tiếp vào ba trụ cột: doanh nghiệp xuất khẩu có đơn hàng phục hồi, chuỗi cung ứng vật liệu phục vụ đầu tư công và các hệ thống bán lẻ hiện đại đã hoàn tất quá trình tinh gọn chi phí.',
        ],
        blockquote: {
          quote:
            'Thị trường chứng khoán hiếm khi chờ đến khi mọi chỉ số vĩ mô đều rực rỡ mới bắt đầu tăng giá. Giai đoạn sinh lời tốt nhất luôn xuất hiện khi chi phí vốn đã chạm đáy và lợi nhuận doanh nghiệp bắt đầu vượt qua điểm hòa vốn chu kỳ.',
          attribution: 'Góc nhìn Sói Già Chứng Khoán — Báo cáo Chiến lược Quý IV',
        },
      },
      {
        id: 'dinh-gia-va-chenh-lech-loi-suat',
        heading: '2. So sánh định giá & Ma trận phân bổ vốn',
        paragraphs: [
          'Ở vùng điểm 1,285, chỉ số VN-INDEX đang giao dịch quanh mức P/E dự phóng 12.1 lần — thấp hơn gần 1 độ lệch chuẩn so với bình quân 10 năm (14.6 lần). Quan trọng hơn, nếu loại trừ nhóm doanh nghiệp bất động sản đang trong quá trình xử lý trái phiếu, tốc độ tăng trưởng lợi nhuận sau thuế của nhóm phi tài chính đầu ngành dự phóng đạt 19–22% trong 12 tháng tới.',
          'Điều này đặt nhà đầu tư định chế trước một bài toán đơn giản: giữ tiền mặt ở lãi suất thực thấp hay phân bổ từng phần vào các doanh nghiệp sở hữu lợi thế cạnh tranh bền vững ngay trước thềm chu kỳ tái định giá.',
        ],
        dataTable: {
          caption: 'Bảng 1 — So sánh hấp dẫn định giá các nhóm ngành trọng tâm theo mô hình Stock Wolf',
          headers: ['Nhóm ngành', 'P/E dự phóng', 'Tăng trưởng LNST', 'Động lực chính', 'Khuyến nghị tỷ trọng'],
          rows: [
            ['Ngân hàng chất lượng cao', '8.4x', '+15.5%', 'Tín dụng hồi phục, chi phí dự phòng giảm', '30% — Trụ cột'],
            ['Thép & Vật liệu hạ tầng', '12.6x', '+34.0%', 'Công suất mới & giải ngân đầu tư công', '20% — Chu kỳ'],
            ['Bán lẻ tiêu dùng hiện đại', '18.2x', '+38.5%', 'Tái cấu trúc xong, biên gộp mở rộng', '20% — Tăng trưởng'],
            ['Công nghệ & Xuất khẩu PM', '24.5x', '+22.0%', 'Đơn hàng AI & chuyển đổi số toàn cầu', '15% — Dài hạn'],
            ['Chứng khoán đầu ngành', '14.8x', '+24.0%', 'Thanh khoản cải thiện & câu chuyện nâng hạng', '15% — Đòn bẩy Beta'],
          ],
        },
      },
      {
        id: 'hanh-dong-cua-stock-wolf',
        heading: '3. Nguyên tắc giải ngân kỷ luật trong 90 ngày tới',
        paragraphs: [
          'Rủi ro lớn nhất ở giai đoạn chuyển giao không nằm ở việc chọn sai hoàn toàn xu hướng vĩ mô, mà nằm ở cách đi vốn thiếu kỷ luật: mua đuổi hưng phấn ở phiên bùng nổ và cắt lỗ hoảng loạn ở nhịp rung lắc tỷ giá ngắn hạn. Tại Stock Wolf, chúng tôi duy trì nguyên tắc giải ngân 3 đợt theo vùng định giá mục tiêu, kết hợp quản trị tỷ trọng ký quỹ dưới 20% tổng tài sản ròng.',
          'Trong ba tuần tới, lịch công bố dữ liệu lạm phát Mỹ và tiến độ giải ngân đầu tư công cuối năm sẽ tạo ra các nhịp biến động mạnh trong phiên. Đó chính là cơ hội tích lũy lý tưởng đối với các mã cốt lõi trong danh sách theo dõi như VCB, HPG và MWG.',
        ],
      },
    ],
  },

  // SECONDARY FEATURE 1 (Center Column Bottom Left)
  {
    id: 'secondary-hpg-dung-quat-2',
    slug: 'hpg-dung-quat-2-va-diem-roi-loi-nhuan-thep-hrc',
    title: 'HPG & Siêu dự án Dung Quất 2: Đọc vị điểm rơi dòng tiền và biên lợi nhuận HRC',
    subtitle:
      'Phân tích cấu trúc giá vốn quặng sắt – than cốc và kịch bản công suất chạy 85% trong năm đầu thương mại hóa.',
    category: 'Định giá Doanh nghiệp',
    tickers: ['HPG'],
    publishedAt: '09 Tháng 12, 2026',
    timestampShort: 'Hôm qua · 16:40',
    readTime: '7 phút đọc',
    author: 'Hoàng Nam',
    authorRole: 'Chuyên viên Phân tích Doanh nghiệp Cấp cao',
    placement: 'secondary',
    graphic: 'steel-cycle',
    graphicCaption: 'Hình 2 — Biến động chênh lệch giá HRC nội địa và chi phí đầu vào quặng sắt/than cốc.',
    keyTakeaways: [
      'Khi hoàn thành đầy đủ phân kỳ 1 và 2, công suất thép thô của Hòa Phát vượt mốc 14 triệu tấn/năm.',
      'Biên lợi nhuận gộp dự phóng mở rộng thêm 210 điểm cơ bản nhờ tối ưu quy mô lò cao và tự chủ điện nhiệt dư.',
      'Vùng giá dưới 29,000 đồng phản ánh mức P/B 1.6x — hấp dẫn cho tầm nhìn đầu tư 18–24 tháng.',
    ],
    sections: [
      {
        id: 'quy-mo-dung-quat-2',
        heading: '1. Bước nhảy vọt về cấu trúc công suất thép dẹt',
        paragraphs: [
          'Nhiều năm qua, thép cuộn cán nóng (HRC) tại Việt Nam luôn rơi vào tình trạng cung không đủ cầu, buộc các doanh nghiệp tôn mạ và ống thép phải nhập khẩu hàng triệu tấn mỗi năm. Khu liên hợp Dung Quất 2 được thiết kế chuyên biệt cho dòng sản phẩm thép chất lượng cao này, giúp Hòa Phát không chỉ tăng sản lượng mà còn nâng cấp vị thế trong chuỗi giá trị công nghiệp.',
          'Khác với thép xây dựng có tính mùa vụ mạnh theo bất động sản dân dụng, thép HRC phục vụ sâu cho ngành cơ khí chế tạo, vỏ container, đóng tàu và công nghiệp phụ trợ — những phân khúc đang tăng trưởng ổn định theo dòng vốn FDI dịch chuyển vào Việt Nam.',
        ],
        blockquote: {
          quote:
            'Với doanh nghiệp sản xuất cơ bản, lợi thế cạnh tranh tối thượng là chi phí sản xuất thấp nhất ngành. Dung Quất 2 củng cố hàng rào chi phí đó trong ít nhất một thập kỷ tới.',
          attribution: 'Trích Báo cáo Định giá Doanh nghiệp — Stock Wolf Desk',
        },
      },
      {
        id: 'dinh-gia-hpg',
        heading: '2. Kịch bản định giá thận trọng vs. Cơ sở',
        paragraphs: [
          'Sử dụng kết hợp phương pháp EV/EBITDA mục tiêu 8.5x và chiết khấu dòng tiền tự do doanh nghiệp (FCFF) với chi phí vốn bình quân WACC 11.2%, vùng giá trị hợp lý của HPG nằm trong khoảng 34,500 – 37,000 đồng/cổ phiếu.',
        ],
        dataTable: {
          caption: 'Bảng 2 — Dự phóng kết quả kinh doanh cốt lõi của HPG',
          headers: ['Chỉ tiêu (Tỷ đồng)', '2024 Thực hiện', '2025 Ước tính', '2026 Dự phóng'],
          rows: [
            ['Doanh thu thuần', '138,850', '162,400', '198,600'],
            ['Biên lợi nhuận gộp', '13.4%', '14.8%', '16.5%'],
            ['Lợi nhuận sau thuế', '12,020', '15,450', '21,050'],
            ['Nợ ròng / EBITDA', '1.9x', '1.7x', '1.2x'],
          ],
        },
      },
    ],
  },

  // SECONDARY FEATURE 2 (Center Column Bottom Right)
  {
    id: 'secondary-fpt-ai-factory',
    slug: 'fpt-va-bai-toan-tang-truong-kep-tu-ai-factory',
    title: 'FPT ở mức định giá 24x P/E: Đắt hay rẻ khi AI Factory bắt đầu đóng góp doanh thu?',
    subtitle:
      'Bóc tách chất lượng dòng tiền từ thị trường Nhật Bản và tốc độ thu hồi vốn của khoản đầu tư hạ tầng GPU.',
    category: 'Định giá Doanh nghiệp',
    tickers: ['FPT'],
    publishedAt: '08 Tháng 12, 2026',
    timestampShort: '08/12 · 11:20',
    readTime: '6 phút đọc',
    author: 'Đức Minh',
    authorRole: 'Nhà sáng lập & Giám đốc Nghiên cứu STOCK WOLF',
    placement: 'secondary',
    graphic: 'tech-ai-export',
    graphicCaption: 'Hình 3 — Cơ cấu doanh thu xuất khẩu phần mềm theo thị trường và tỷ trọng dịch vụ Chuyển đổi số.',
    keyTakeaways: [
      'Thị trường Nhật Bản tiếp tục là động lực chính với tốc độ tăng trưởng tính theo đồng Yên vượt 30%.',
      'Khấu hao hạ tầng AI Factory trong năm đầu có thể tạo áp lực nhẹ lên biên EBITDA nhưng tạo lợi thế khách hàng doanh nghiệp dài hạn.',
      'Phù hợp chiến lược tích sản định kỳ hoặc gia tăng khi thị trường chung điều chỉnh kỹ thuật.',
    ],
    sections: [
      {
        id: 'dong-tien-xuat-khau',
        heading: '1. Chất lượng doanh thu từ khối công nghệ toàn cầu',
        paragraphs: [
          'Điểm khác biệt lớn nhất của FPT so với phần còn lại của thị trường Việt Nam là khả năng duy trì tăng trưởng lợi nhuận trên 20% gần như không bị đứt gãy qua nhiều chu kỳ kinh tế. Bí quyết nằm ở mô hình doanh thu định kỳ từ các hợp đồng bảo trì và nâng cấp hệ thống lõi cho các tập đoàn Nhật Bản, Mỹ và châu Âu.',
          'Việc triển khai AI Factory không đơn thuần là câu chuyện truyền thông công nghệ, mà là bước nâng cấp dịch vụ từ gia công phần mềm theo giờ công (man-month) sang cung cấp hạ tầng điện toán và giải pháp AI tích hợp có biên lợi nhuận cao hơn.',
        ],
        blockquote: {
          quote:
            'Đừng bao giờ đánh giá một doanh nghiệp tăng trưởng kép 20%/năm bằng lăng kính P/E tĩnh của một doanh nghiệp chu kỳ.',
          attribution: 'Ghi chú Định giá — Stock Wolf Research',
        },
      },
    ],
  },

  // LEFT COLUMN MACRO FEED (5 concise macro updates)
  {
    id: 'macro-monetary-policy',
    slug: 'chinh-sach-tien-te-sbv-linh-hoat-qua-kenh-omo',
    title: 'NHNN điều tiết nhịp nhàng qua kênh OMO: Tín hiệu giữ ổn định mặt bằng lãi suất cho vay',
    subtitle:
      'Phân tích khối lượng tín phiếu đáo hạn và lượng bơm ròng kỳ hạn 7–14 ngày nhằm hỗ trợ thanh khoản cuối năm.',
    category: 'Vĩ mô Việt Nam',
    macroTag: 'Chính sách tiền tệ',
    tickers: ['VCB', 'ACB'],
    publishedAt: '10 Tháng 12, 2026',
    timestampShort: '09:45',
    readTime: '4 phút đọc',
    author: 'Thu Hà',
    authorRole: 'Chuyên gia Phân tích Vĩ mô & Tiền tệ',
    placement: 'macro-feed',
    graphic: 'macro-liquidity',
    graphicCaption: 'Hình — Diễn biến lãi suất liên ngân hàng qua đêm và lượng lưu hành tín phiếu NHNN.',
    keyTakeaways: [
      'Lãi suất liên ngân hàng qua đêm hạ nhiệt về quanh 3.6% sau nhịp căng thanh khoản cục bộ.',
      'Ưu tiên hàng đầu của nhà điều hành vẫn là cân bằng giữa ổn định tỷ giá và hỗ trợ chi phí vốn doanh nghiệp.',
    ],
    sections: [
      {
        id: 'nghiep-vu-thi-truong-mo',
        heading: '1. Nhịp điệu điều hành thanh khoản ngắn hạn',
        paragraphs: [
          'Trong 5 phiên giao dịch gần nhất, Ngân hàng Nhà nước duy trì bơm ròng linh hoạt qua kênh cầm cố giấy tờ có giá (OMO) nhằm đáp ứng nhu cầu thanh khoản mùa cao điểm cuối năm. Động thái này nhanh chóng kéo lãi suất qua đêm liên ngân hàng hạ nhiệt gần 90 điểm cơ bản.',
          'Thông điệp cốt lõi gửi tới thị trường cổ phiếu là rất rõ ràng: cơ quan điều hành không thắt chặt đột ngột thanh khoản nội tệ, qua đó bảo vệ đà hồi phục của tín dụng sản xuất kinh doanh.',
        ],
        blockquote: {
          quote:
            'Thanh khoản liên ngân hàng là mạch máu của thị trường vốn; khi chi phí huy động ngắn hạn được giữ ổn định, áp lực bán tháo do yếu tố tiền tệ được triệt tiêu.',
          attribution: 'Thu Hà — Bộ phận Vĩ mô STOCK WOLF',
        },
      },
    ],
  },
  {
    id: 'macro-public-investment',
    slug: 'giai-ngan-dau-tu-cong-tang-toc-quy-4',
    title: 'Giải ngân đầu tư công bứt tốc giai đoạn nước rút: Nhóm doanh nghiệp hạ tầng nào hưởng lợi thực?',
    subtitle:
      'Điểm danh các đại dự án cao tốc Bắc – Nam và sân bay Long Thành bước vào giai đoạn nghiệm thu khối lượng lớn.',
    category: 'Vĩ mô Việt Nam',
    macroTag: 'Đầu tư công',
    tickers: ['HPG'],
    publishedAt: '10 Tháng 12, 2026',
    timestampShort: '07:30',
    readTime: '5 phút đọc',
    author: 'Thu Hà',
    authorRole: 'Chuyên gia Phân tích Vĩ mô & Tiền tệ',
    placement: 'macro-feed',
    graphic: 'public-capex',
    graphicCaption: 'Hình — Tiến độ giải ngân vốn đầu tư công lũy kế so với kế hoạch Thủ tướng giao.',
    keyTakeaways: [
      'Tốc độ giải ngân quý IV thường chiếm tới 38–42% tổng khối lượng cả năm.',
      'Thay vì chọn nhà thầu biên mỏng, dòng tiền thông minh ưu tiên doanh nghiệp cung ứng vật liệu lõi có vị thế định giá.',
    ],
    sections: [
      {
        id: 'dong-tien-ha-tang',
        heading: '1. Phân biệt giữa câu chuyện kỳ vọng và dòng tiền thực thu',
        paragraphs: [
          'Mỗi khi thông tin thúc đẩy giải ngân đầu tư công xuất hiện, nhóm cổ phiếu xây lắp thường phản ứng nhanh nhất về mặt tâm lý. Tuy nhiên, bóc tách báo cáo lưu chuyển tiền tệ cho thấy nhiều nhà thầu nhỏ có biên lợi nhuận ròng dưới 3% và khoản phải thu lớn.',
          'Ở chiều ngược lại, các doanh nghiệp cung ứng thép xây dựng, nhựa đường và đá xây dựng sở hữu mỏ gần đại dự án lại là bên thu tiền mặt nhanh và cải thiện biên lợi nhuận thực chất nhất.',
        ],
      },
    ],
  },
  {
    id: 'macro-fx-pressure',
    slug: 'ty-gia-usd-vnd-va-bien-do-an-toan-cua-khoi-ngoai',
    title: 'Tỷ giá USD/VND neo quanh 25,420: Áp lực từ DXY đã đến điểm bão hòa hay chưa?',
    subtitle:
      'Đánh giá tác động của lộ trình lãi suất Fed, cán cân thương mại thặng dư và dòng vốn kiều hối cuối năm lên đồng VND.',
    category: 'Vĩ mô Việt Nam',
    macroTag: 'Tỷ giá',
    tickers: ['VCB', 'FPT'],
    publishedAt: '09 Tháng 12, 2026',
    timestampShort: 'Hôm qua',
    readTime: '5 phút đọc',
    author: 'Đức Minh',
    authorRole: 'Nhà sáng lập & Giám đốc Nghiên cứu STOCK WOLF',
    placement: 'macro-feed',
    graphic: 'fx-corridor',
    graphicCaption: 'Hình — Tương quan chỉ số DXY quốc tế và tỷ giá giao ngay USD/VND tại ngân hàng thương mại.',
    keyTakeaways: [
      'Thặng dư thương mại duy trì trên 22 tỷ USD tạo bộ đệm ngoại tệ thực chất cho VND.',
      'Đà bán ròng của khối ngoại có dấu hiệu thu hẹp mạnh khi chênh lệch lãi suất USD–VND ngừng nới rộng.',
    ],
    sections: [
      {
        id: 'bo-dem-ngoai-te',
        heading: '1. Ba lớp phòng vệ của tỷ giá VND',
        paragraphs: [
          'Bất chấp những nhịp phục hồi kỹ thuật của chỉ số USD Index (DXY) quốc tế, tỷ giá USD/VND vẫn vận hành có trật tự nhờ ba yếu tố nền tảng: xuất siêu bền vững từ khối FDI, dòng kiều hối mùa cao điểm và giải ngân vốn đầu tư trực tiếp nước ngoài đạt mức kỷ lục.',
          'Với nhà đầu tư cổ phiếu, điểm mấu chốt cần theo dõi là mức biến động tỷ giá có vượt ngưỡng 3.5% cả năm hay không. Khi tỷ giá duy trì dưới ngưỡng kiểm soát, dòng vốn ngoại có cơ sở quay lại giải ngân tại nhóm bluechip đầu ngành.',
        ],
      },
    ],
  },
  {
    id: 'macro-foreign-flow',
    slug: 'dong-von-ngoai-va-lo-trinh-nang-hang-ftse',
    title: 'Dòng vốn ngoại đảo chiều mua ròng cục bộ: Tín hiệu sớm trước kỳ đánh giá nâng hạng FTSE',
    subtitle:
      'Khối lượng giao dịch theo cơ chế không yêu cầu ký quỹ trước (Non-prefunding) tăng trưởng ấn tượng qua các công ty chứng khoán lớn.',
    category: 'Vĩ mô Việt Nam',
    macroTag: 'Dòng vốn ngoại',
    tickers: ['SSI', 'HPG', 'VCB'],
    publishedAt: '08 Tháng 12, 2026',
    timestampShort: '08/12',
    readTime: '4 phút đọc',
    author: 'Thu Hà',
    authorRole: 'Chuyên gia Phân tích Vĩ mô & Tiền tệ',
    placement: 'macro-feed',
    graphic: 'brokerage-flow',
    graphicCaption: 'Hình — Giá trị mua/bán ròng lũy kế của khối ngoại tại nhóm cổ phiếu đủ điều kiện FTSE Emerging.',
    keyTakeaways: [
      'Ước tính dòng vốn thụ động ETF có thể phân bổ 1.2 – 1.6 tỷ USD khi Việt Nam chính thức vào rổ Thị trường Mới nổi Thứ cấp.',
      'Các cổ phiếu còn room ngoại dồi dào và thanh khoản cao sẽ nằm ở tâm điểm giải ngân đầu tiên.',
    ],
    sections: [
      {
        id: 'tac-dong-nang-hang',
        heading: '1. Ai đón dòng tiền định chế đầu tiên?',
        paragraphs: [
          'Thay vì dàn trải, các quỹ mô phỏng chỉ số mới nổi áp dụng bộ tiêu chí khắt khe về vốn hóa tự do chuyển nhượng, giá trị giao dịch bình quân ngày và tỷ lệ sở hữu nước ngoài còn lại. Nhóm cổ phiếu trụ như HPG, VCB, SSI và VHM thường chiếm tỷ trọng cao trong danh mục mô phỏng.',
        ],
      },
    ],
  },
  {
    id: 'macro-bond-yield',
    slug: 'loi-suat-trai-phieu-chinh-phu-va-chi-bao-rui-ro',
    title: 'Đường cong lợi suất TPCP Việt Nam dốc lên nhẹ: Tín hiệu tăng trưởng lành mạnh hay cảnh báo?',
    subtitle:
      'Cách đọc độ dốc giữa kỳ hạn 2 năm và 10 năm để định vị pha chu kỳ kinh tế chuẩn xác như các quỹ định chế.',
    category: 'Vĩ mô Việt Nam',
    macroTag: 'Lãi suất',
    tickers: ['VCB', 'ACB'],
    publishedAt: '07 Tháng 12, 2026',
    timestampShort: '07/12',
    readTime: '5 phút đọc',
    author: 'Đức Minh',
    authorRole: 'Nhà sáng lập & Giám đốc Nghiên cứu STOCK WOLF',
    placement: 'macro-feed',
    graphic: 'bank-nim',
    graphicCaption: 'Hình — Đường cong lợi suất trái phiếu Chính phủ kỳ hạn 1 năm đến 15 năm.',
    keyTakeaways: [
      'Độ dốc dương cho thấy thị trường trái phiếu đang định giá kịch bản tăng trưởng GDP tích cực hơn trong trung hạn.',
      'Ngân hàng có tỷ trọng CASA cao thường hưởng lợi khi đường cong lợi suất dốc lên ổn định.',
    ],
    sections: [
      {
        id: 'doc-duong-cong-loi-suat',
        heading: '1. Giải mã thông điệp từ thị trường nợ',
        paragraphs: [
          'Thị trường trái phiếu luôn phản ánh kỳ vọng kinh tế lạnh lùng và sớm hơn thị trường cổ phiếu. Việc lợi suất kỳ hạn ngắn giữ thấp trong khi kỳ hạn 10 năm nhích nhẹ phản ánh áp lực lạm phát vẫn trong tầm kiểm soát còn kỳ vọng cầu tín dụng trung dài hạn đang ấm dần.',
        ],
      },
    ],
  },

  // EQUITY RESEARCH DESK ARTICLES
  {
    id: 'equity-mwg-turnaround',
    slug: 'mwg-tu-tai-cau-truc-sang-chu-ky-mo-rong-bien-loi-nhuan',
    title: 'MWG — Khi Bách Hóa Xanh bước qua điểm hòa vốn: Mô hình định giá SOTP 2027',
    subtitle:
      'Định giá tách phần (Sum-of-the-Parts) giữa chuỗi ICT truyền thống tạo tiền mặt và động cơ tăng trưởng Bách Hóa Xanh.',
    category: 'Định giá Doanh nghiệp',
    tickers: ['MWG'],
    publishedAt: '09 Tháng 12, 2026',
    timestampShort: '09/12/2026',
    readTime: '8 phút đọc',
    author: 'Hoàng Nam',
    authorRole: 'Chuyên viên Phân tích Doanh nghiệp Cấp cao',
    placement: 'research-desk',
    graphic: 'retail-recovery',
    graphicCaption: 'Hình — Quỹ đạo doanh thu bình quân/cửa hàng và biên lợi nhuận ròng Bách Hóa Xanh.',
    keyTakeaways: [
      'Mô hình SOTP định giá chuỗi Thế Giới Di Động & Điện Máy Xanh ở mức 11x P/E và Bách Hóa Xanh ở mức 0.95x P/S.',
      'Chi phí khấu hao giảm mạnh sau đợt đóng cửa các điểm bán kém hiệu quả tạo đòn bẩy lợi nhuận rõ nét.',
    ],
    sections: [
      {
        id: 'luan-diem-sotp',
        heading: '1. Tại sao cần định giá tách phần (SOTP) đối với MWG?',
        paragraphs: [
          'Đặt hai mảng kinh doanh có đặc tính vòng đời hoàn toàn khác nhau vào chung một hệ số P/E tổng hợp là sai lầm phổ biến khiến thị trường đánh giá thấp tiềm năng của MWG. Trong khi Thế Giới Di Động và Điện Máy Xanh đóng vai trò "bò sữa" tạo dòng tiền ổn định, Bách Hóa Xanh lại nằm ở pha tăng tốc thị phần bán lẻ hiện đại.',
          'Khi tỷ lệ hao hụt hàng tươi sống giảm xuống dưới 2% và chi phí logistics trên doanh thu được tối ưu, mỗi đồng doanh thu tăng thêm tại Bách Hóa Xanh chuyển hóa thành lợi nhuận ròng với tốc độ rất cao.',
        ],
        blockquote: {
          quote:
            'Bán lẻ thực phẩm là cuộc chơi của kỷ luật vận hành từng phần trăm biên gộp. Khi vượt qua điểm hòa vốn chuỗi, đòn bẩy hoạt động sẽ mở rộng mạnh mẽ hơn dự đoán tuyến tính của thị trường.',
          attribution: 'Hoàng Nam — Equity Research Desk',
        },
      },
    ],
  },
  {
    id: 'sector-banking-2027',
    slug: 'bao-cao-nganh-ngan-hang-phan-hoa-nim-va-chat-luong-tai-san',
    title: 'Báo cáo Ngành Ngân hàng: Cuộc đua giữ biên lãi ròng (NIM) và bộ đệm trích lập dự phòng',
    subtitle:
      'So sánh chi phí vốn, tỷ lệ CASA và chất lượng danh mục cho vay giữa nhóm quốc doanh (VCB) và nhóm tư nhân bán lẻ sạch (ACB).',
    category: 'Báo cáo Ngành',
    tickers: ['VCB', 'ACB'],
    publishedAt: '07 Tháng 12, 2026',
    timestampShort: '07/12/2026',
    readTime: '10 phút đọc',
    author: 'Đức Minh',
    authorRole: 'Nhà sáng lập & Giám đốc Nghiên cứu STOCK WOLF',
    placement: 'research-desk',
    graphic: 'bank-nim',
    graphicCaption: 'Hình — Ma trận tỷ lệ bao phủ nợ xấu (LLR) và hiệu suất sinh lời ROE của các ngân hàng niêm yết.',
    keyTakeaways: [
      'Sự phân hóa trong ngành ngân hàng ngày càng sâu sắc dựa trên chất lượng tài sản thực và chi phí huy động.',
      'Ưu tiên nhóm ngân hàng có tỷ lệ nợ nhóm 2 giảm liên tiếp 2 quý và định giá P/B hợp lý so với ROE.',
    ],
    sections: [
      {
        id: 'phan-hoa-ngan-hang',
        heading: '1. Không phải mọi cổ phiếu ngân hàng "rẻ" đều là món hời',
        paragraphs: [
          'Trên sàn hiện có nhiều ngân hàng giao dịch dưới 1.0 lần giá trị sổ sách (P/B), nhưng mức chiết khấu đó thường phản ánh gánh nặng nợ tái cơ cấu và trái phiếu doanh nghiệp còn tồn đọng. Ngược lại, những ngân hàng giữ được kỷ luật tín dụng chặt chẽ như VCB và ACB lại có khả năng tăng trưởng lợi nhuận đều đặn mà không đánh đổi bằng rủi ro bảng cân đối.',
        ],
      },
    ],
  },
  {
    id: 'sector-brokerage-upgrade',
    slug: 'bao-cao-nganh-chung-khoan-bien-du-dia-margin-va-nang-hang',
    title: 'Báo cáo Ngành Chứng khoán: Dư địa cho vay ký quỹ và cú hích từ thanh khoản tổ chức',
    subtitle:
      'Phân tích tỷ lệ Dư nợ Margin / Vốn chủ sở hữu và lợi thế cạnh tranh của SSI trong cuộc đua thu hút dòng vốn ngoại.',
    category: 'Báo cáo Ngành',
    tickers: ['SSI'],
    publishedAt: '06 Tháng 12, 2026',
    timestampShort: '06/12/2026',
    readTime: '7 phút đọc',
    author: 'Hoàng Nam',
    authorRole: 'Chuyên viên Phân tích Doanh nghiệp Cấp cao',
    placement: 'research-desk',
    graphic: 'brokerage-flow',
    graphicCaption: 'Hình — Quy mô vốn chủ sở hữu và dư địa cho vay ký quỹ tại Top 5 công ty chứng khoán.',
    keyTakeaways: [
      'Cạnh tranh phí giao dịch bằng 0 đẩy trọng tâm lợi nhuận về mảng cho vay margin, tư vấn IB và dịch vụ khách hàng tổ chức.',
      'Các công ty có quy mô vốn chủ lớn và chi phí vay vốn quốc tế thấp chiếm ưu thế tuyệt đối.',
    ],
    sections: [
      {
        id: 'dong-luc-nganh-ck',
        heading: '1. Khi cuộc chơi chuyển từ bán lẻ sang định chế',
        paragraphs: [
          'Cơ chế giao dịch không yêu cầu ký quỹ 100% trước cho nhà đầu tư tổ chức nước ngoài đòi hỏi công ty chứng khoán phải sở hữu bộ đệm vốn cực lớn và hệ thống quản trị rủi ro thanh toán chuẩn quốc tế. Đây là hàng rào kỹ thuật giúp các tên tuổi dẫn đầu như SSI mở rộng thị phần định chế.',
        ],
      },
    ],
  },
  {
    id: 'strategy-portfolio-risk',
    slug: 'chien-luoc-co-cau-danh-muc-va-quan-tri-vi-the-khi-thi-truong-sideway',
    title: 'Chiến lược Giao dịch: Cách phân bổ 4 tầng vốn và quản trị vị thế trong vùng tích lũy biên hẹp',
    subtitle:
      'Khung tư duy hành động của Stock Wolf giúp tránh "bào mòn tài khoản" bởi giao dịch quá mức và tối ưu tỷ lệ Lợi nhuận/Rủi ro (R:R ≥ 3:1).',
    category: 'Chiến lược Giao dịch',
    tickers: ['MWG', 'HPG', 'FPT'],
    publishedAt: '05 Tháng 12, 2026',
    timestampShort: '05/12/2026',
    readTime: '8 phút đọc',
    author: 'Đức Minh',
    authorRole: 'Nhà sáng lập & Giám đốc Nghiên cứu STOCK WOLF',
    placement: 'research-desk',
    graphic: 'risk-matrix',
    graphicCaption: 'Hình — Mô hình phân bổ danh mục 4 tầng vốn và ngưỡng cắt lỗ kỷ luật theo biến động ATR.',
    keyTakeaways: [
      'Giới hạn tối đa 5–7 mã cổ phiếu trong danh mục để kiểm soát sâu từng doanh nghiệp.',
      'Không bao giờ mở mới vị thế nếu tỷ lệ Lợi nhuận kỳ vọng / Rủi ro cắt lỗ dưới 2.5 lần.',
      'Tách biệt rõ phần danh mục tích sản cơ bản (Core) và phần giao dịch theo xu hướng dòng tiền (Satellite).',
    ],
    sections: [
      {
        id: 'khung-4-tang-von',
        heading: '1. Quy tắc Core – Satellite của nhà đầu tư chuyên nghiệp',
        paragraphs: [
          'Phần lớn nhà đầu tư thua lỗ không phải vì thiếu thông tin, mà vì trộn lẫn khung thời gian: mua một cổ phiếu theo luận điểm dài hạn 2 năm nhưng lại bán tháo chỉ sau 3 phiên điều chỉnh kỹ thuật 5%. Hệ thống quản trị vị thế của Stock Wolf giải quyết triệt để vấn đề này bằng cách chia danh mục thành hai phần tách bạch với bộ quy tắc hành động rõ ràng ngay từ trước khi bấm nút đặt lệnh.',
        ],
        blockquote: {
          quote:
            'Kỷ luật quản trị rủi ro không giúp bạn tránh được mọi lệnh thua, nhưng nó bảo đảm không một lệnh sai nào có thể loại bạn khỏi cuộc chơi.',
          attribution: 'Nguyên tắc giao dịch #01 — STOCK WOLF',
        },
      },
    ],
  },

  // ACADEMY LESSON BRIEFINGS (readable inside Article Reader View)
  {
    id: 'academy-lesson-foundation',
    slug: 'nen-tang-cau-truc-thi-truong-va-ban-chat-co-phieu',
    title: 'Bài giảng 01: Bản chất Cổ phiếu, Cấu trúc Sàn giao dịch và Tư duy sở hữu Doanh nghiệp',
    subtitle:
      'Thiết lập nền móng tư duy đúng ngay từ ngày đầu để phân biệt giữa đầu tư giá trị có cơ sở và đầu cơ theo cảm xúc.',
    category: 'Chiến lược Giao dịch',
    tickers: ['VCB', 'FPT'],
    publishedAt: 'Học viện Stock Wolf',
    timestampShort: 'Cấp độ 01',
    readTime: '12 phút đọc',
    author: 'Ban Đào tạo STOCK WOLF',
    authorRole: 'Stock Wolf Academy',
    placement: 'academy',
    graphic: 'macro-liquidity',
    graphicCaption: 'Giáo trình 01 — Mối quan hệ giữa giá trị nội tại doanh nghiệp và dao động giá thị trường.',
    keyTakeaways: [
      'Mỗi mã cổ phiếu là quyền sở hữu một phần dòng tiền tương lai của doanh nghiệp thực.',
      'Hiểu rõ cơ chế khớp lệnh ATO/ATC, biên độ dao động HOSE/HNX/UPCoM và cấu trúc lệnh của dòng tiền lớn.',
    ],
    sections: [
      {
        id: 'tu-duy-nen-tang',
        heading: '1. Nhìn qua bảng điện để thấy doanh nghiệp phía sau',
        paragraphs: [
          'Rất nhiều nhà đầu tư mới bước vào thị trường với thói quen nhìn cổ phiếu như một chuỗi ba chữ cái nhấp nháy xanh đỏ. Điểm xuất phát đúng đắn tại Stock Wolf Academy là thay đổi lăng kính đó: trước khi xem đồ thị kỹ thuật, bạn phải trả lời được doanh nghiệp bán sản phẩm gì, ai là khách hàng, và nguồn lợi nhuận có lặp lại được hay không.',
        ],
      },
    ],
  },
  {
    id: 'academy-lesson-financials',
    slug: 'doc-hieu-bao-cao-tai-chinh-va-3-tru-cot-dinh-gia',
    title: 'Bài giảng 02: Giải phẫu 3 Báo cáo Tài chính & Nhận diện Dấu hiệu Xào nấu Lợi nhuận',
    subtitle:
      'Cách đối chiếu Bảng cân đối kế toán, Kết quả kinh doanh và Lưu chuyển tiền tệ chỉ trong 15 phút kiểm tra nhanh.',
    category: 'Định giá Doanh nghiệp',
    tickers: ['MWG', 'HPG'],
    publishedAt: 'Học viện Stock Wolf',
    timestampShort: 'Cấp độ 02',
    readTime: '15 phút đọc',
    author: 'Ban Đào tạo STOCK WOLF',
    authorRole: 'Stock Wolf Academy',
    placement: 'academy',
    graphic: 'retail-recovery',
    graphicCaption: 'Giáo trình 02 — Quy trình kiểm tra chéo Lợi nhuận sau thuế và Dòng tiền hoạt động (CFO).',
    keyTakeaways: [
      'Luôn đối chiếu tỷ lệ CFO / Lợi nhuận sau thuế qua ít nhất 3 năm liên tiếp.',
      'Cảnh giác khi khoản phải thu và hàng tồn kho tăng nhanh hơn tốc độ tăng doanh thu.',
    ],
    sections: [
      {
        id: 'ba-bao-cao',
        heading: '1. Lợi nhuận trên giấy vs. Tiền mặt thực thu',
        paragraphs: [
          'Doanh thu có thể được ghi nhận sớm thông qua chính sách bán chịu, nhưng dòng tiền thuần từ hoạt động kinh doanh (CFO) rất khó ngụy tạo trong dài hạn. Một doanh nghiệp chất lượng cao luôn cho thấy dòng tiền hoạt động bám sát hoặc vượt lợi nhuận kế toán.',
        ],
      },
    ],
  },
  {
    id: 'academy-lesson-macro',
    slug: 'dong-ho-chu-ky-kinh-te-va-luan-chuyen-nhom-nganh',
    title: 'Bài giảng 03: Đồng hồ Chu kỳ Kinh tế & Quy luật Luân chuyển Dòng tiền giữa các Nhóm ngành',
    subtitle:
      'Kết nối Lãi suất, Lạm phát, Tỷ giá và Tăng trưởng tín dụng để xác định nhóm ngành dẫn sóng ở từng giai đoạn.',
    category: 'Vĩ mô Việt Nam',
    tickers: ['VCB', 'HPG', 'SSI'],
    publishedAt: 'Học viện Stock Wolf',
    timestampShort: 'Cấp độ 03',
    readTime: '14 phút đọc',
    author: 'Ban Đào tạo STOCK WOLF',
    authorRole: 'Stock Wolf Academy',
    placement: 'academy',
    graphic: 'fx-corridor',
    graphicCaption: 'Giáo trình 03 — 4 pha chu kỳ kinh tế và thứ tự dẫn dắt của các nhóm ngành chủ lực.',
    keyTakeaways: [
      'Pha phục hồi sớm ưu ái nhóm nhạy cảm lãi suất: Chứng khoán, Ngân hàng và Bất động sản nền sạch.',
      'Pha tăng trưởng mở rộng chuyển dòng tiền sang Sản xuất, Thép, Bán lẻ và Công nghệ.',
    ],
    sections: [
      {
        id: 'chu-ky-nganh',
        heading: '1. Chọn đúng nhóm ngành giúp bạn thắng 60% cuộc chơi',
        paragraphs: [
          'Ngay cả một doanh nghiệp tốt cũng khó đi ngược cơn gió ngược vĩ mô của cả ngành. Hiểu rõ vị trí hiện tại trên đồng hồ chu kỳ giúp nhà đầu tư đặt cược thuận theo hướng chảy của dòng vốn tổ chức.',
        ],
      },
    ],
  },
  {
    id: 'academy-lesson-risk',
    slug: 'quan-tri-rui-ro-tam-ly-va-quy-tac-di-von',
    title: 'Bài giảng 04: Toán học của Quản trị Rủi ro, Quy mô Vị thế & Kiểm soát Tâm lý Giao dịch',
    subtitle:
      'Tại sao lỗ 50% cần lãi 100% để về bờ và cách thiết kế bộ quy tắc cắt lỗ, chốt lời từng phần không phụ thuộc cảm xúc.',
    category: 'Chiến lược Giao dịch',
    tickers: ['FPT', 'ACB'],
    publishedAt: 'Học viện Stock Wolf',
    timestampShort: 'Cấp độ 04',
    readTime: '11 phút đọc',
    author: 'Ban Đào tạo STOCK WOLF',
    authorRole: 'Stock Wolf Academy',
    placement: 'academy',
    graphic: 'risk-matrix',
    graphicCaption: 'Giáo trình 04 — Bảng bất đối xứng giữa mức sụt giảm tài sản và tỷ suất cần thiết để hòa vốn.',
    keyTakeaways: [
      'Không bao giờ để một giao dịch đơn lẻ gây thiệt hại vượt quá 1.5% – 2% tổng NAV.',
      'Ghi nhật ký giao dịch sau mỗi lệnh đóng để loại bỏ các lỗi tâm lý lặp lại.',
    ],
    sections: [
      {
        id: 'toan-hoc-rui-ro',
        heading: '1. Bảo toàn vốn trước khi nghĩ đến lãi kép',
        paragraphs: [
          'Sự bất đối xứng toán học của thua lỗ là quy luật khắc nghiệt nhất trên thị trường tài chính. Bảo vệ phần lõi tài sản trong các pha giảm sâu là điều kiện tiên quyết để bạn còn sức mua khi cơ hội định giá rẻ xuất hiện.',
        ],
      },
    ],
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'yt-weekly-brief',
    platform: 'YouTube',
    title: 'Bóc tách Dòng tiền Tuần: VN-INDEX vượt 1,285 — Chiến lược hành động với Ngân hàng & Thép',
    duration: '18:42',
    views: '24.6K lượt xem',
    publishedAt: 'Phát sóng 2 giờ trước',
    summary:
      'Phân tích trực quan cấu trúc thanh khoản HOSE, vùng kháng cự – hỗ trợ quan trọng của VN30 và kiểm tra định giá nhanh 4 cổ phiếu trọng điểm HPG, MWG, SSI, FPT.',
    chapters: [
      { time: '00:00', label: 'Toàn cảnh vĩ mô & biến động tỷ giá tuần qua' },
      { time: '05:15', label: 'Đọc vị dòng tiền tổ chức tại nhóm Ngân hàng & Thép' },
      { time: '11:30', label: 'Kịch bản giao dịch tuần tới & ngưỡng quản trị rủi ro' },
    ],
    graphic: 'macro-liquidity',
    externalUrlKey: 'youtube',
  },
  {
    id: 'tt-quick-take',
    platform: 'TikTok',
    title: '60 giây nhận diện bẫy P/E rẻ ở cổ phiếu chu kỳ',
    duration: '00:58',
    views: '68.2K lượt xem',
    publishedAt: 'Hôm qua',
    summary:
      'Vì sao cổ phiếu thép hay vận tải biển có P/E 4x–5x lại thường ở vùng đỉnh chu kỳ lợi nhuận, còn P/E cao lại xuất hiện ở vùng đáy?',
    chapters: [
      { time: '00:00', label: 'Cái bẫy phổ biến nhất của nhà đầu tư F0' },
      { time: '00:22', label: 'Khi nào nên dùng P/B thay cho P/E?' },
      { time: '00:44', label: 'Ví dụ thực chiến trên sàn HOSE' },
    ],
    graphic: 'steel-cycle',
    externalUrlKey: 'tiktok',
  },
];

export const ACADEMY_STAGES: AcademyStage[] = [
  {
    id: 'stage-1',
    stepNumber: '01',
    title: 'Nền tảng Chứng khoán',
    subtitle: 'Thiết lập tư duy sở hữu doanh nghiệp & cơ chế thị trường',
    level: 'Cấp độ Cơ bản',
    focusMetrics: '4 chuyên đề · 3 giờ học',
    description:
      'Hiểu bản chất vận hành của thị trường vốn Việt Nam, cách đọc bảng giá định chế, cấu trúc lệnh giao dịch và xây dựng kỷ luật đầu tư từ những ngày đầu tiên.',
    lessons: [
      {
        id: 'l1-1',
        code: '01.1',
        title: 'Bản chất Cổ phiếu, Cấu trúc Sàn HOSE/HNX & Tư duy sở hữu',
        duration: '12 phút đọc',
        summary: 'Tách biệt giữa dao động giá ngắn hạn và giá trị nội tại doanh nghiệp.',
        articleId: 'academy-lesson-foundation',
      },
      {
        id: 'l1-2',
        code: '01.2',
        title: 'Cơ chế khớp lệnh ATO/ATC, Thanh khoản & Cách đọc dòng tiền lớn',
        duration: '10 phút đọc',
        summary: 'Nhận diện dấu chân tổ chức qua biến động khối lượng và biên độ giá.',
        articleId: 'strategy-portfolio-risk',
      },
    ],
  },
  {
    id: 'stage-2',
    stepNumber: '02',
    title: 'Đọc hiểu Báo cáo Tài chính & Định giá',
    subtitle: 'Giải phẫu doanh nghiệp, kiểm tra dòng tiền & tính giá trị hợp lý',
    level: 'Cấp độ Trung cấp',
    focusMetrics: '6 chuyên đề · 5 giờ học',
    description:
      'Làm chủ 3 báo cáo tài chính trọng yếu, phát hiện sớm rủi ro lợi nhuận ảo, và áp dụng linh hoạt các phương pháp P/E, P/B, EV/EBITDA và SOTP cho từng nhóm ngành.',
    lessons: [
      {
        id: 'l2-1',
        code: '02.1',
        title: 'Giải phẫu 3 Báo cáo Tài chính & Nhận diện Xào nấu Lợi nhuận',
        duration: '15 phút đọc',
        summary: 'Đối chiếu chất lượng lợi nhuận với dòng tiền hoạt động thực (CFO).',
        articleId: 'academy-lesson-financials',
      },
      {
        id: 'l2-2',
        code: '02.2',
        title: 'Thực hành định giá tách phần (SOTP) qua case study MWG',
        duration: '8 phút đọc',
        summary: 'Cách định giá doanh nghiệp đa mảng có tốc độ tăng trưởng khác nhau.',
        articleId: 'equity-mwg-turnaround',
      },
    ],
  },
  {
    id: 'stage-3',
    stepNumber: '03',
    title: 'Phân tích Vĩ mô & Chu kỳ',
    subtitle: 'Đọc vị Lãi suất, Tỷ giá, Tín dụng & Luân chuyển nhóm ngành',
    level: 'Cấp độ Nâng cao',
    focusMetrics: '5 chuyên đề · 4.5 giờ học',
    description:
      'Kết nối chính sách tiền tệ NHNN, lợi suất trái phiếu, tỷ giá USD/VND và chu kỳ tín dụng để xác định thời điểm giải ngân thuận gió lớn.',
    lessons: [
      {
        id: 'l3-1',
        code: '03.1',
        title: 'Đồng hồ Chu kỳ Kinh tế & Quy luật Luân chuyển Nhóm ngành',
        duration: '14 phút đọc',
        summary: 'Bản đồ phân bổ vốn qua 4 pha Phục hồi – Tăng trưởng – Quá nhiệt – Suy giảm.',
        articleId: 'academy-lesson-macro',
      },
      {
        id: 'l3-2',
        code: '03.2',
        title: 'Thực chiến đọc Tỷ giá USD/VND và Nghiệp vụ OMO của NHNN',
        duration: '5 phút đọc',
        summary: 'Theo dõi các chỉ báo tiền tệ có độ trễ thấp trước khi thị trường phản ứng.',
        articleId: 'macro-monetary-policy',
      },
    ],
  },
  {
    id: 'stage-4',
    stepNumber: '04',
    title: 'Quản trị Rủi ro',
    subtitle: 'Xây dựng hệ thống đi vốn, cắt lỗ kỷ luật & tâm lý giao dịch',
    level: 'Cấp độ Thực chiến',
    focusMetrics: '4 chuyên đề · 3.5 giờ học',
    description:
      'Thiết kế khung phân bổ Core – Satellite, tính toán quy mô vị thế theo mức chịu đựng rủi ro (R-multiple) và bảo vệ thành quả lãi kép bền vững.',
    lessons: [
      {
        id: 'l4-1',
        code: '04.1',
        title: 'Toán học Quản trị Rủi ro, Quy mô Vị thế & Tâm lý Giao dịch',
        duration: '11 phút đọc',
        summary: 'Kiểm soát mức sụt giảm tối đa (Max Drawdown) và quy tắc bảo toàn NAV.',
        articleId: 'academy-lesson-risk',
      },
      {
        id: 'l4-2',
        code: '04.2',
        title: 'Chiến lược Phân bổ 4 Tầng vốn trong thị trường tích lũy',
        duration: '8 phút đọc',
        summary: 'Tối ưu tỷ lệ Lợi nhuận/Rủi ro và tránh giao dịch quá mức.',
        articleId: 'strategy-portfolio-risk',
      },
    ],
  },
];
