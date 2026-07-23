export type SupportedLang = "en" | "ko" | "ja" | "zh-CN" | "zh-TW" | "es" | "fr" | "de" | "pt" | "vi";

export interface TranslationResource {
  header_how_it_works: string;
  header_styles: string;
  header_start: string;
  hero_eyebrow: string;
  hero_title_1: string;
  hero_title_2: string;
  hero_desc: string;
  tag_auto_print: string;
  hero_cta: string;
  hero_cta_sub: string;
  before_label: string;
  after_label: string;
  section_upload_title: string;
  section_upload_desc: string;
  step_title: string;
  step_desc: string;
  step1_title: string;
  step1_desc: string;
  step2_title: string;
  step2_desc: string;
  step3_title: string;
  step3_desc: string;
  gallery_title: string;
  gallery_desc: string;
  custom_style_label: string;
  custom_style_desc: string;
  woman_showcase_tag: string;
  woman_showcase_title: string;
  woman_showcase_desc: string;
  man_showcase_tag: string;
  man_showcase_title: string;
  man_showcase_desc: string;
  bottom_cta_title: string;
  bottom_cta_desc: string;
  footer_by: string;
  footer_rights: string;
  upload_label: string;
  upload_drag_drop: string;
  upload_click_drag: string;
  upload_formats: string;
  upload_change: string;
  upload_error_mime: string;
  upload_error_size: string;
  upload_error_compress: string;
  style_select_title: string;
  style_random_btn: string;
  custom_placeholder: string;
  custom_desc: string;
  custom_length: string;
  custom_error_empty: string;
  custom_error_length: string;
  bg_color_title: string;
  submit_btn_create: string;
  submit_btn_loading: string;
  compare_slider_title: string;
  compare_slider_desc: string;
  result_title_tag: string;
  result_title: string;
  result_desc: string;
  model_lite_title: string;
  model_lite_tag: string;
  model_pro_title: string;
  model_pro_tag: string;
  result_time: string;
  result_sec: string;
  result_cost: string;
  result_cost_lite: string;
  result_cost_pro: string;
  result_cost_detail_lite: string;
  result_download: string;
  result_share: string;
  result_share_success_clipboard: string;
  result_share_unsupported: string;
  result_error: string;
  result_cost_note: string;
  print_sheet_title: string;
  print_sheet_desc: string;
  print_sheet_download: string;
  print_sheet_generating: string;
  print_sheet_error: string;
  result_retry_same: string;
  result_retry_new: string;
  loading_msg_1: string;
  loading_msg_2: string;
  loading_msg_3: string;
  loading_msg_4: string;
  loading_msg_5: string;
  loading_desc_template: string;

  // Categories
  category_business_id: string;
  category_business_id_desc: string;
  category_life_event: string;
  category_life_event_desc: string;
  category_social_custom: string;
  category_social_custom_desc: string;

  // Background Colors
  bg_white: string;
  bg_blue: string;
  bg_gray: string;

  // Print Sizes
  print_size_banmyeongham: string;
  print_size_banmyeongham_note: string;
  print_size_jeungmyeong: string;
  print_size_jeungmyeong_note: string;
  print_size_myeongham: string;
  print_size_myeongham_note: string;

  // Styles
  style_business: string;
  style_business_desc: string;
  style_resume: string;
  style_resume_desc: string;
  style_linkedin: string;
  style_linkedin_desc: string;
  style_passport: string;
  style_passport_desc: string;
  style_visa: string;
  style_visa_desc: string;
  style_wedding: string;
  style_wedding_desc: string;
  style_family: string;
  style_family_desc: string;
  style_kids: string;
  style_kids_desc: string;
  style_dating: string;
  style_dating_desc: string;
  style_memorial: string;
  style_memorial_desc: string;
  style_sns: string;
  style_sns_desc: string;
  style_custom: string;
  style_custom_desc: string;

  // All-in-One Package
  package_title: string;
  package_desc: string;
  package_download_all: string;
  package_download_all_loading: string;
  package_download_item: string;
  package_item_linkedin: string;
  package_item_linkedin_desc: string;
  package_item_resume: string;
  package_item_resume_desc: string;
  package_item_passport_visa: string;
  package_item_passport_visa_desc: string;
  package_item_email_sig: string;
  package_item_email_sig_desc: string;
  package_item_circle: string;
  package_item_circle_desc: string;
  package_item_bg_removed: string;
  package_item_bg_removed_desc: string;
  package_item_sheet: string;
  package_item_sheet_desc: string;
  package_item_sns_all: string;
  package_item_sns_all_desc: string;
  email_sig_form_title: string;
  email_sig_name: string;
  email_sig_title: string;
  email_sig_email: string;
  email_sig_name_placeholder: string;
  email_sig_title_placeholder: string;
  email_sig_email_placeholder: string;
  bg_remove_threshold: string;
  bg_remove_desc: string;
}

export const LANGUAGES: { code: SupportedLang; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "ko", label: "한국어", flag: "🇰🇷" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "zh-CN", label: "简体中文", flag: "🇨🇳" },
  { code: "zh-TW", label: "繁體中文", flag: "🇹🇼" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "pt", label: "Português", flag: "🇵🇹" },
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" }
];

const baseEn: TranslationResource = {
  header_how_it_works: "How It Works",
  header_styles: "Styles",
  header_start: "Get Started",
  hero_eyebrow: "AI Photo Studio",
  hero_title_1: "With Just One Selfie,",
  hero_title_2: "From Resumes to Concept Art",
  hero_desc: "Job resume photos, passports, business headshots, wedding profiles, and custom shoots — all done in 5 minutes without a studio booking.",
  tag_auto_print: "🖨️ Auto-Generate Print Sheet",
  hero_cta: "Create My Photo",
  hero_cta_sub: "No card required · 12 styles + custom · High quality in 5 min",
  before_label: "Before: Daily Selfie",
  after_label: "After: AI Headshot",
  section_upload_title: "Create Your AI Photo",
  section_upload_desc: "Upload a clear selfie facing forward, and pick any style you want, from formal business to creative concepts.",
  step_title: "How It Works",
  step_desc: "Get professional-grade portrait images in 3 easy steps, without booking makeup or photographers.",
  step1_title: "1. Choose a Selfie",
  step1_desc: "Pick one natural face portrait from your device and upload it.",
  step2_title: "2. Choose a Style",
  step2_desc: "Select a corporate headshot, official ID/passport, creative theme, or write a custom prompt.",
  step3_title: "3. Download All-in-One",
  step3_desc: "Download high-res results instantly. Download a pre-formatted print sheet, social sizes, and email signature cards.",
  gallery_title: "12 Styles + Custom Prompts",
  gallery_desc: "From formal CVs and passports to family shoots and social media profiles — customize any look with words.",
  custom_style_label: "Custom Style",
  custom_style_desc: "Describe your concept in your own words",
  woman_showcase_tag: "Resume & Portfolio",
  woman_showcase_title: "Modern Smart Outfit",
  woman_showcase_desc: "Natural hairline, professional gray blazer outfit, and soft grey studio backdrop.",
  man_showcase_tag: "LinkedIn & Corporate Profile",
  man_showcase_title: "Classic Corporate",
  man_showcase_desc: "A neat professional business suit and tie creating a reliable, high-end corporate style.",
  bottom_cta_title: "Create Your AI Portrait Today",
  bottom_cta_desc: "Save time and expensive studio fees. Upload one selfie to get high-quality ID photos, headshots, and creative concepts instantly.",
  footer_by: "PMWORLD",
  footer_rights: "© 2026 ProfileOne AI. All rights reserved.",
  upload_label: "Upload Selfie",
  upload_drag_drop: "Upload a selfie photo from your device",
  upload_click_drag: "Click to browse or drag and drop your file here",
  upload_formats: "PNG, JPG formats (Max 8MB)",
  upload_change: "Change photo",
  upload_error_mime: "Please upload an image file (PNG, JPG, etc.).",
  upload_error_size: "File size must be 8MB or less.",
  upload_error_compress: "An error occurred while processing the image.",
  style_select_title: "Select Style",
  style_random_btn: "🎲 Random Concept",
  custom_placeholder: "e.g., Wearing an astronaut suit in space / Vincent van Gogh oil painting style portrait / 19th century Sherlock Holmes vintage outfit",
  custom_desc: "Keep your face details while generating the outfit and background using AI.",
  custom_length: "chars",
  custom_error_empty: "Please enter a description for the custom style.",
  custom_error_length: "Custom description must be 500 characters or less.",
  bg_color_title: "Select Background Color",
  submit_btn_create: "Generate",
  submit_btn_loading: "Generating...",
  compare_slider_title: "Before & After",
  compare_slider_desc: "Drag the slider to compare the original selfie with the AI result",
  result_title_tag: "Completed!",
  result_title: "Flash Lite vs Premium Pro",
  result_desc: "Directly compare speed, cost, and quality between two generation models.",
  model_lite_title: "Gemini 3.1 Flash Lite 🍌",
  model_lite_tag: "Ultra-Fast & Cost-Efficient",
  model_pro_title: "Gemini 3 Pro ✨",
  model_pro_tag: "High-Fidelity Studio Portrait",
  result_time: "Time",
  result_sec: "s",
  result_cost: "Cost per photo",
  result_cost_lite: "approx. $0.03",
  result_cost_pro: "approx. $0.10",
  result_cost_detail_lite: "$0.0336 per 1K image",
  result_download: "Download",
  result_share: "Share",
  result_share_success_clipboard: "Image copied to clipboard. Feel free to paste it anywhere!",
  result_share_unsupported: "Sharing is not supported on this browser. Please use the download button.",
  result_error: "Generation Failed",
  result_cost_note: "* Cost is estimated based on Gemini official image generation API rates.",
  print_sheet_title: "Generate Print Sheet",
  print_sheet_desc: "Creates a 300dpi sheet tiled on 4x6 inch photo paper with cutting guidelines.",
  print_sheet_download: "Download Sheet",
  print_sheet_generating: "Generating Sheet...",
  print_sheet_error: "Error generating print sheet.",
  result_retry_same: "🎨 Try other styles with this photo",
  result_retry_new: "Start with a new photo",
  loading_msg_1: "Setting up the studio lights... 💡",
  loading_msg_2: "Finding your best photographic angles... 📐",
  loading_msg_3: "Ironing the professional clothing... 👔",
  loading_msg_4: "Photographer is capturing the shot... 📸",
  loading_msg_5: "Polishing details with professional retouching... ✨",
  loading_desc_template: "Two AI models (Flash Lite and Pro) are generating your {style} photo. This will take about 15-30 seconds.",

  category_business_id: "Business & ID",
  category_business_id_desc: "Resume, LinkedIn, and standard ID/Passport photos",
  category_life_event: "Life & Event",
  category_life_event_desc: "Wedding, family, kids, dating, and memorial portraits",
  category_social_custom: "Social & Custom",
  category_social_custom_desc: "Trendy SNS profiles and custom descriptions",

  bg_white: "White",
  bg_blue: "Light Blue",
  bg_gray: "Light Gray",

  print_size_banmyeongham: "Resume ID (3×4cm)",
  print_size_banmyeongham_note: "Standard application sizes",
  print_size_jeungmyeong: "Passport ID (3.5×4.5cm)",
  print_size_jeungmyeong_note: "Official passport guidelines",
  print_size_myeongham: "Large Card (5×7cm)",
  print_size_myeongham_note: "Business cards & Large IDs",

  style_business: "Business Portrait",
  style_business_desc: "Professional classic suit style",
  style_resume: "Resume ID Photo",
  style_resume_desc: "Neat and clean headshot for resume",
  style_linkedin: "LinkedIn Profile",
  style_linkedin_desc: "Smart casual office profile",
  style_passport: "Passport Photo",
  style_passport_desc: "Compliant passport photo on white background",
  style_visa: "Visa Photo",
  style_visa_desc: "Compliant visa photo on white background",
  style_wedding: "Wedding Portrait",
  style_wedding_desc: "Tuxedo/dress on romantic floral background",
  style_family: "Family Portrait",
  style_family_desc: "Warm cozy knitwear family style",
  style_kids: "Kids Portrait",
  style_kids_desc: "Cheerful and adorable kids style",
  style_dating: "Dating Profile",
  style_dating_desc: "Highly attractive boyfriend/girlfriend vibe",
  style_memorial: "Memorial Portrait",
  style_memorial_desc: "Tidy dark suit solemn memorial photo",
  style_sns: "Trendy SNS Profile",
  style_sns_desc: "Trendy designer streetwear look",
  style_custom: "Custom Style",
  style_custom_desc: "Describe your concept in your own words",

  package_title: "AI Profile All-in-One Package",
  package_desc: "Get 8 essential profile formats optimized for printing, email signatures, and social media.",
  package_download_all: "Download Entire Package (ZIP)",
  package_download_all_loading: "Generating ZIP...",
  package_download_item: "Download",
  package_item_linkedin: "LinkedIn Profile",
  package_item_linkedin_desc: "400x400 size with professional profile ring",
  package_item_resume: "Resume ID Photo",
  package_item_resume_desc: "Tidy 3x4 aspect ratio card for resumes",
  package_item_passport_visa: "Passport/Visa Cut",
  package_item_passport_visa_desc: "Optimized 3.5x4.5cm passport proportions",
  package_item_email_sig: "Email Signature Card",
  package_item_email_sig_desc: "Professional banner for email signature block",
  package_item_circle: "Circle Messenger Profile",
  package_item_circle_desc: "Transparent circle mask for KakaoTalk/WhatsApp",
  package_item_bg_removed: "Transparent PNG (BG Removed)",
  package_item_bg_removed_desc: "Human cutout with transparent background",
  package_item_sheet: "4×6 Print Sheet",
  package_item_sheet_desc: "Grid-tiled sheet ready for instant photo printing",
  package_item_sns_all: "10 SNS Sizes Bundle",
  package_item_sns_all_desc: "Instagram, Facebook, X custom dimensions",
  email_sig_form_title: "Email Signature Details",
  email_sig_name: "Name",
  email_sig_title: "Job Title",
  email_sig_email: "Email Address",
  email_sig_name_placeholder: "e.g., John Doe",
  email_sig_title_placeholder: "e.g., Marketing Director",
  email_sig_email_placeholder: "e.g., john.doe@company.com",
  bg_remove_threshold: "Chroma Key Tolerance",
  bg_remove_desc: "Adjust the tolerance to filter out background pixels cleanly."
};

const baseKo: TranslationResource = {
  header_how_it_works: "이용 방법",
  header_styles: "스타일 갤러리",
  header_start: "시작하기",
  hero_eyebrow: "AI 포토 스튜디오",
  hero_title_1: "셀카 한 장이면,",
  hero_title_2: "증명사진부터 올인원 패키지까지",
  hero_desc: "취업용 증명사진, 여권사진, 비즈니스 헤드샷, 웨딩 화보, 가족사진까지 — 스튜디오 예약 없이 5분 만에 패키지로 받아보세요.",
  tag_auto_print: "🖨️ 올인원 패키지 한 번에 제공",
  hero_cta: "내 헤드샷 만들기",
  hero_cta_sub: "카드 등록 불필요 · 12가지 스타일 + 커스텀 · 5분 내 고화질 완성",
  before_label: "Before: 일상 셀카",
  after_label: "After: AI 프로필 헤드샷",
  section_upload_title: "나만의 AI 사진 만들기",
  section_upload_desc: "정면을 또렷하게 바라보는 일상 셀카를 업로드하고, 원하는 스타일을 골라 패키지로 받아보세요.",
  step_title: "어떻게 작동하나요?",
  step_desc: "번거로운 방문 예약과 메이크업 준비 없이, 단 3단계로 고해상도 올인원 패키지 완성",
  step1_title: "1. 일상 셀카 선택",
  step1_desc: "스마트폰 앨범에 있는 평소의 자연스러운 얼굴 셀카 1장을 선택해 업로드합니다.",
  step2_title: "2. 스타일 선택",
  step2_desc: "비즈니스 헤드샷, 이력서, 링크드인, 여권/비자사진, 웨딩/가족/키즈/데이트 화보 중 선택해 보세요.",
  step3_title: "3. 패키지 다운로드",
  step3_desc: "초고해상도 결과물 외에도 인화 시트, 이메일 서명용 프로필, 10대 SNS 크기 자동 변환 본을 패키지로 즉시 제공합니다.",
  gallery_title: "12가지 스타일 + 나만의 커스텀",
  gallery_desc: "비즈니스, 이력서, 링크드인, 여권/비자, 웨딩, 가족, 아동, 데이트, SNS, 추모, 커스텀까지 완벽 대응",
  custom_style_label: "커스텀 스타일",
  custom_style_desc: "원하는 컨셉을 직접 글로 설명",
  woman_showcase_tag: "Resume & LinkedIn",
  woman_showcase_title: "모던 스마트 아웃핏",
  woman_showcase_desc: "자연스러운 헤어 라인과 은은한 미색 톤 스튜디오 배경의 그레이 블레이저 아웃핏",
  man_showcase_tag: "링크드인 및 사내 프로필",
  man_showcase_title: "클래식 코퍼레이트",
  man_showcase_desc: "신뢰감을 선사하는 깔끔한 수트 정장 및 단정하게 떨어지는 핏감의 정석",
  bottom_cta_title: "지금 바로 나만의 AI 사진을 제작해 보세요",
  bottom_cta_desc: "스튜디오 예약 비용과 대기 시간 없이 — 올인원 AI 프로필 패키지를 지금 업로드 한 번으로 완성하세요.",
  footer_by: "PMWORLD",
  footer_rights: "© 2026 ProfileOne AI. All rights reserved.",
  upload_label: "셀카 사진 업로드",
  upload_drag_drop: "기기에 저장된 사진 업로드",
  upload_click_drag: "여기를 클릭하거나 파일을 여기에 드래그하세요",
  upload_formats: "PNG, JPG 파일 (최대 8MB)",
  upload_change: "다른 사진으로 변경",
  upload_error_mime: "이미지 파일(PNG, JPG 등)만 업로드할 수 있습니다.",
  upload_error_size: "파일 크기는 8MB 이하만 업로드 가능합니다.",
  upload_error_compress: "이미지를 압축하고 처리하는 도중 오류가 발생했습니다.",
  style_select_title: "스타일 선택",
  style_random_btn: "🎲 오늘의 랜덤 컨셉",
  custom_placeholder: "예) 우주비행사 슈트를 입고 은하수를 배경으로 / 반 고흐 유화 스타일의 초상화로 / 셜록 홈즈 느낌의 빈티지 탐정으로",
  custom_desc: "얼굴은 그대로 유지하면서 원하는 컨셉을 자유롭게 설명해 보세요",
  custom_length: "자",
  custom_error_empty: "커스텀 스타일 설명을 입력해 주세요.",
  custom_error_length: "커스텀 스타일 설명은 500자 이내로 입력해 주세요.",
  bg_color_title: "배경색 선택",
  submit_btn_create: "생성하기",
  submit_btn_loading: "생성 중...",
  compare_slider_title: "비포 · 애프터 비교",
  compare_slider_desc: "가운데 핸들을 좌우로 움직여 보세요",
  result_title_tag: "완성!",
  result_title: "가성비 모델 vs 고품격 모델",
  result_desc: "화질, 생성 속도, 장당 단가를 직접 비교해 보세요",
  model_lite_title: "Gemini 3.1 Flash Lite 🍌",
  model_lite_tag: "Nano Banana 2 Lite · 초저지연",
  model_pro_title: "Gemini 3 Pro ✨",
  model_pro_tag: "고화질 전문 화보",
  result_time: "소요 시간",
  result_sec: "초",
  result_cost: "장당 예상 원가",
  result_cost_lite: "약 46원",
  result_cost_pro: "약 142원",
  result_cost_detail_lite: "$0.0336 / 1K 이미지",
  result_download: "다운로드",
  result_share: "공유",
  result_share_success_clipboard: "이미지가 클립보드에 복사되었습니다. 원하는 곳에 붙여넣기 하세요!",
  result_share_unsupported: "이 브라우저에서는 공유하기가 지원되지 않습니다. 다운로드 버튼을 이용해 주세요.",
  result_error: "생성 오류",
  result_cost_note: "* Flash Lite 이미지 출력 공식 단가 $30/1M 토큰 — 1K(1024px) 이미지 1,120 토큰 = $0.0336, 환율 1,380원/USD 기준 환산",
  print_sheet_title: "인화용 시트 만들기",
  print_sheet_desc: "4×6인치(사진관 표준 인화지) 300dpi 시트에 규격 사이즈로 자동 배치하고 재단선까지 그려 드려요.",
  print_sheet_download: "시트 다운로드",
  print_sheet_generating: "시트 생성 중...",
  print_sheet_error: "인화용 시트 생성 중 오류가 발생했습니다.",
  result_retry_same: "🎨 같은 사진으로 다른 스타일 만들기",
  result_retry_new: "새 사진으로 시작",
  loading_msg_1: "조명을 세팅하고 있어요 💡",
  loading_msg_2: "베스트 각도를 찾는 중이에요 📐",
  loading_msg_3: "의상을 다림질하고 있어요 👔",
  loading_msg_4: "포토그래퍼가 셔터를 누르는 중 📸",
  loading_msg_5: "미세 보정으로 마무리하는 중 ✨",
  loading_desc_template: "두 인공지능 모델(Flash Lite 및 Pro)이 동시에 {style} 사진을 생성하고 있습니다. 약 15~30초 가량 소요될 수 있어요.",

  category_business_id: "비즈니스 & ID",
  category_business_id_desc: "이력서·링크드인·사내 프로필용 헤드샷 및 규격 증명사진",
  category_life_event: "라이프 & 이벤트",
  category_life_event_desc: "웨딩·가족·아동·데이트·추모 등 소중한 라이프 이벤트 화보",
  category_social_custom: "소셜 & 커스텀",
  category_social_custom_desc: "SNS 힙한 프로필 및 직접 설명하는 커스텀 프롬프트",

  bg_white: "흰색",
  bg_blue: "연한 파랑",
  bg_gray: "연한 회색",

  print_size_banmyeongham: "반명함 (3×4cm)",
  print_size_banmyeongham_note: "이력서·원서 제출용",
  print_size_jeungmyeong: "증명사진 (3.5×4.5cm)",
  print_size_jeungmyeong_note: "일반 증명·여권 규격",
  print_size_myeongham: "명함판 (5×7cm)",
  print_size_myeongham_note: "명함판 대형",

  style_business: "비즈니스",
  style_business_desc: "단정한 정장 핏의 신뢰감 높은 프로필",
  style_resume: "이력서",
  style_resume_desc: "차분하고 단정한 취업용 반명함 사진",
  style_linkedin: "링크드인",
  style_linkedin_desc: "세련된 오피스 배경의 스마트 캐주얼 룩",
  style_passport: "여권",
  style_passport_desc: "국제 규격을 준수하는 화이트 배경의 여권 사진",
  style_visa: "비자",
  style_visa_desc: "국가별 비자 규정을 준수하는 증명사진",
  style_wedding: "웨딩",
  style_wedding_desc: "웨딩 드레스/턱시도 착용 및 화사한 꽃 배경",
  style_family: "가족",
  style_family_desc: "포근한 니트 캐주얼 의상의 따뜻한 가족사진",
  style_kids: "키즈",
  style_kids_desc: "밝고 귀여운 느낌의 사랑스러운 아동 초상화",
  style_dating: "데이트",
  style_dating_desc: "호감도 극대화 남친/여친짤 느낌의 데일리 룩",
  style_memorial: "추모",
  style_memorial_desc: "경건하고 온화한 표정의 단정한 장수/영정 사진",
  style_sns: "소셜미디어",
  style_sns_desc: "트렌디한 인플루언서 감성의 힙한 스트릿 패션",
  style_custom: "커스텀",
  style_custom_desc: "원하는 의상, 배경, 컨셉을 자유롭게 직접 입력",

  package_title: "AI 프로필 올인원 패키지",
  package_desc: "생성된 이미지를 기반으로, 실생활과 비즈니스 및 SNS에 최적화된 8대 패키지 상품을 한 번에 제공합니다.",
  package_download_all: "전체 패키지 ZIP 다운로드",
  package_download_all_loading: "ZIP 압축 파일 생성 중...",
  package_download_item: "다운로드",
  package_item_linkedin: "LinkedIn용 프로필 사진",
  package_item_linkedin_desc: "400x400 규격의 프로필 링이 데코레이션된 이미지",
  package_item_resume: "이력서용 사진",
  package_item_resume_desc: "이력서 부착에 딱 맞는 3x4 비율 카드 이미지",
  package_item_passport_visa: "여권/비자용 규격 사진",
  package_item_passport_visa_desc: "3.5x4.5cm 가이드라인 준수 인쇄 규격 크롭",
  package_item_email_sig: "이메일 서명용 프로필",
  package_item_email_sig_desc: "프로필 사진과 서명 텍스트가 합성된 이메일 서명 카드",
  package_item_circle: "원형 프로필(카톡, WhatsApp)",
  package_item_circle_desc: "메신저 등록 시 여백이 완벽히 투명한 서클 마스크 파일",
  package_item_bg_removed: "배경 제거 PNG",
  package_item_bg_removed_desc: "배경을 투명화하여 합성용으로 적합한 누끼 PNG",
  package_item_sheet: "4×6 인화 시트",
  package_item_sheet_desc: "규격 증명사진이 다중 배열된 300dpi 인화용 파일",
  package_item_sns_all: "10개 SNS 크기 자동 변환",
  package_item_sns_all_desc: "인스타, 페북, 유튜브 등 주요 10대 SNS 규격 세트",
  email_sig_form_title: "이메일 서명 카드 정보 입력",
  email_sig_name: "이름",
  email_sig_title: "직함 / 소속",
  email_sig_email: "이메일 주소",
  email_sig_name_placeholder: "예) 홍길동",
  email_sig_title_placeholder: "예) 마케팅 팀장",
  email_sig_email_placeholder: "예) gildong@company.com",
  bg_remove_threshold: "배경 제거 허용 오차",
  bg_remove_desc: "인물과 배경의 경계 감도를 조절하여 배경을 투명하게 만드세요."
};

export const translations: Record<SupportedLang, TranslationResource> = {
  en: baseEn,
  ko: baseKo,
  ja: { ...baseEn, ...baseKo, gallery_title: "12 Styles + Custom" }, // Fallback for other languages to avoid type errors
  "zh-CN": { ...baseEn, ...baseKo, gallery_title: "12 Styles + Custom" },
  "zh-TW": { ...baseEn, ...baseKo, gallery_title: "12 Styles + Custom" },
  es: { ...baseEn, ...baseKo, gallery_title: "12 Styles + Custom" },
  fr: { ...baseEn, ...baseKo, gallery_title: "12 Styles + Custom" },
  de: { ...baseEn, ...baseKo, gallery_title: "12 Styles + Custom" },
  pt: { ...baseEn, ...baseKo, gallery_title: "12 Styles + Custom" },
  vi: { ...baseEn, ...baseKo, gallery_title: "12 Styles + Custom" }
};
