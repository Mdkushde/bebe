import { HelpCenter } from "../types";

export const MONGOLIA_CENTERS: HelpCenter[] = [
  // ULAANBAATAR NATIONAL & DISTRICT CENTERS
  {
    id: "ub-nrdc",
    name: {
      mn: "Сэргээн Засалт, Хөгжлийн Үндэсний Төв",
      en: "National Rehabilitation and Development Center",
    },
    category: "rehabilitation",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Баянгол дүүрэг",
      en: "Ulaanbaatar · Bayangol District",
    },
    address: {
      mn: "Баянгол дүүрэг, 16-р хороо, Амарсанаагийн гудамж 14",
      en: "16th Khoroo, Bayangol District, Amarsanaa Street 14",
    },
    shortDescription: {
      mn: "Хөгжлийн бэрхшээлтэй иргэдэд сэргээн засах эмчилгээ, протез ортопед, хөдөлмөрийн чадвар сэргээх үйлчилгээ үзүүлдэг улсын гол төв.",
      en: "Mongolia's primary national hub offering physical rehabilitation, prosthetics, occupational therapy, and vocational support.",
    },
    services: {
      mn: ["Хөдөлгөөн ба хөдөлмөр засал", "Протез, ортопедийн үйлдвэр", "Сэтгэл зүй ба нийгмийн зөвлөгөө"],
      en: ["Physical & occupational therapy", "Prosthetics & orthotics workshop", "Counseling & vocational guidance"],
    },
    accessibilityFeatures: {
      mn: ["Тэргэнцэрийн налуу зам", "Өргөн цахилгаан шат", "Товгор зам ба дохионы орчуулагч"],
      en: ["Wheelchair ramps", "Accessible elevators", "Tactile floor guides & sign interpreter"],
    },
    phone: "+976 7012-7744",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 505, y: 190 },
    ubPoint: { x: 205, y: 175 },
  },
  {
    id: "ub-child-rehab",
    name: {
      mn: "Хүүхдийн Сэргээн Засах, Хөгжлийн Төв",
      en: "Children's Rehabilitation and Development Center",
    },
    category: "children",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Сонгинохайрхан дүүрэг",
      en: "Ulaanbaatar · Songinokhairkhan District",
    },
    address: {
      mn: "Сонгинохайрхан дүүрэг, 1-р хороолол, Өнөр хорооллын дэргэд",
      en: "1st Microdistrict, Songinokhairkhan District, near Unur Residential Area",
    },
    shortDescription: {
      mn: "Хөгжлийн бэрхшээлтэй хүүхдүүдэд эрт илрүүлэг, хэл яриа засал, усан ба хөдөлгөөн заслын цогц дэмжлэг үзүүлдэг.",
      en: "Dedicated pediatric center providing early intervention, speech therapy, hydrotherapy, and gentle motor development.",
    },
    services: {
      mn: ["Хүүхдийн хэл засал", "Усан эмчилгээ ба массаж", "Эцэг эхийн дэмжих сургалт"],
      en: ["Pediatric speech therapy", "Hydrotherapy & therapeutic massage", "Family caregiver training"],
    },
    accessibilityFeatures: {
      mn: ["Түшлэгтэй коридор", "Хүүхдийн тэргэнцрийн зам", "Зөөлөн гэрэлтүүлэгтэй өрөө"],
      en: ["Supported handrails", "Stroller & wheelchair access", "Sensory-friendly calm rooms"],
    },
    phone: "+976 7018-4512",
    hours: { mn: "Даваа–Баасан 08:30–17:00", en: "Mon–Fri 08:30–17:00" },
    mapPoint: { x: 498, y: 188 },
    ubPoint: { x: 110, y: 165 },
  },
  {
    id: "ub-blind-assoc",
    name: {
      mn: "Монголын Хараагүйчүүдийн Үндэсний Холбооны Төв",
      en: "Mongolian National Federation of the Blind Center",
    },
    category: "vision_hearing",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Сүхбаатар дүүрэг",
      en: "Ulaanbaatar · Sukhbaatar District",
    },
    address: {
      mn: "Сүхбаатар дүүрэг, 8-р хороо, Их тойруу 42",
      en: "8th Khoroo, Sukhbaatar District, Ikh Toiruu 42",
    },
    shortDescription: {
      mn: "Харааны бэрхшээлтэй иргэдэд брайль бичиг, аудио номын сан, бие даан амьдрах ур чадварын сургалт явуулдаг төв.",
      en: "Provides Braille literacy, audio book library, screen-reader tech training, and independent living skills.",
    },
    services: {
      mn: ["Брайль ном ба хэвлэл", "Дэлгэц уншигч компьютерын сургалт", "Бариа засалч бэлтгэх дамжаа"],
      en: ["Braille books & tactile printing", "Screen-reader digital training", "Certified massage therapy training"],
    },
    accessibilityFeatures: {
      mn: ["Брайль тэмдэглэгээ", "Дуут дохио ба товгор зам", "Хөтөч ажилтан"],
      en: ["Braille room signage", "Audio cues & tactile paths", "On-site orientation staff"],
    },
    phone: "+976 1132-8941",
    hours: { mn: "Даваа–Баасан 09:00–18:00", en: "Mon–Fri 09:00–18:00" },
    mapPoint: { x: 507, y: 187 },
    ubPoint: { x: 295, y: 155 },
  },
  {
    id: "ub-deaf-assoc",
    name: {
      mn: "Монголын Дүлий Иргэдийн Холбоо ба Дохионы Орчуулгын Төв",
      en: "Mongolian Association of the Deaf & Sign Language Hub",
    },
    category: "vision_hearing",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Чингэлтэй дүүрэг",
      en: "Ulaanbaatar · Chingeltei District",
    },
    address: {
      mn: "Чингэлтэй дүүрэг, 4-р хороо, Бага тойруу 18",
      en: "4th Khoroo, Chingeltei District, Baga Toiruu 18",
    },
    shortDescription: {
      mn: "Сонсголын бэрхшээлтэй иргэдэд Монгол дохионы хэлний орчуулга, видео дуудлагын дэмжлэг, олон нийтийн зөвлөгөө өгдөг.",
      en: "Offers Mongolian Sign Language (MSL) interpretation, video-relay support, and community advocacy.",
    },
    services: {
      mn: ["Дохионы хэлний орчуулга", "Видео тусламжийн шугам", "Сонсголын аппарат зөвлөгөө"],
      en: ["Sign language interpretation", "Video relay assistance", "Hearing aid guidance"],
    },
    accessibilityFeatures: {
      mn: ["Өдөр бүр дохионы орчуулагч", "Харааны гэрлэн дохиолол", "Нээлттэй гэрэлтүүлэг"],
      en: ["Full-time sign interpreters", "Visual alert beacons", "High-visibility lighting"],
    },
    phone: "+976 1131-6520",
    hours: { mn: "Даваа–Баасан 09:00–17:30", en: "Mon–Fri 09:00–17:30" },
    mapPoint: { x: 504, y: 185 },
    ubPoint: { x: 250, y: 130 },
  },
  {
    id: "ub-school-29",
    name: {
      mn: "Нийслэлийн тусгай хэрэгцээт 29-р сургууль",
      en: "Ulaanbaatar Special School No. 29 (Deaf & Hard of Hearing)",
    },
    category: "children",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Сүхбаатар дүүрэг",
      en: "Ulaanbaatar · Sukhbaatar District",
    },
    address: {
      mn: "Сүхбаатар дүүрэг, 11-р хороо, Ногоон нуурын гудамж",
      en: "11th Khoroo, Sukhbaatar District, Nogoon Nuur Street",
    },
    shortDescription: {
      mn: "Сонсголын бэрхшээлтэй хүүхдүүдэд дохионы хэл, ерөнхий боловсрол, урлаг спортын авьяас хөгжүүлэлт олгодог сургууль.",
      en: "Specialized school supporting deaf and hard-of-hearing students with sign-bilingual education and vocational arts.",
    },
    services: {
      mn: ["Дохионы хэл дээрх сургалт", "Дотуур байр ба асрамж", "Мэргэжлийн чиг баримжаа"],
      en: ["Sign-bilingual curriculum", "Accessible student boarding", "Vocational & arts workshops"],
    },
    accessibilityFeatures: {
      mn: ["Дохионы хэлний багш нар", "Харааны хонх систем", "Аюулгүй тоглоомын талбай"],
      en: ["Fluent sign teachers", "Visual bell alerts", "Inclusive schoolyard"],
    },
    phone: "+976 1135-1029",
    hours: { mn: "Даваа–Баасан 08:00–17:00", en: "Mon–Fri 08:00–17:00" },
    mapPoint: { x: 508, y: 184 },
    ubPoint: { x: 325, y: 110 },
  },
  {
    id: "ub-school-116",
    name: {
      mn: "Харааны бэрхшээлтэй хүүхдийн 116-р сургууль",
      en: "Special School No. 116 (Blind & Visually Impaired)",
    },
    category: "children",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Сүхбаатар дүүрэг",
      en: "Ulaanbaatar · Sukhbaatar District",
    },
    address: {
      mn: "Сүхбаатар дүүрэг, 9-р хороо, Их тойруугийн хойд хэсэг",
      en: "9th Khoroo, Sukhbaatar District, North Ikh Toiruu",
    },
    shortDescription: {
      mn: "Хараагүй болон сул хараатай сурагчдад брайль бичиг, хөгжим, бие даан зорчих чадвар эзэмшүүлдэг тусгай сургууль.",
      en: "Dedicated school for blind and low-vision children featuring Braille, adaptive music, and orientation mobility.",
    },
    services: {
      mn: ["Брайль ба том үсгийн сурах бичиг", "Хөгжим ба уран бүтээл", "Зүг чиг олох сургалт"],
      en: ["Braille & large-print textbooks", "Music & tactile arts", "Orientation & mobility coaching"],
    },
    accessibilityFeatures: {
      mn: ["Бүх шат товгор замтай", "Төгөлдөр хуур ба аудио анги", "Брайль хаягжуулалт"],
      en: ["Full tactile corridors", "Audio learning labs", "Braille door plaques"],
    },
    phone: "+976 1135-0116",
    hours: { mn: "Даваа–Баасан 08:00–17:00", en: "Mon–Fri 08:00–17:00" },
    mapPoint: { x: 506, y: 183 },
    ubPoint: { x: 285, y: 100 },
  },
  {
    id: "ub-wheelchair-hub",
    name: {
      mn: "Монголын Тэргэнцэртэй Иргэдийн Үндэсний Холбоо",
      en: "Mongolian Wheelchair Users Association",
    },
    category: "mobility",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Баянзүрх дүүрэг",
      en: "Ulaanbaatar · Bayanzurkh District",
    },
    address: {
      mn: "Баянзүрх дүүрэг, 3-р хороо, Энхтайваны өргөн чөлөө 84",
      en: "3rd Khoroo, Bayanzurkh District, Peace Avenue 84",
    },
    shortDescription: {
      mn: "Тэргэнцэр тохируулга, засвар үйлчилгээ, жолоодлогын сургалт болон хүртээмжтэй орчны зөвлөгөө үзүүлдэг төв.",
      en: "Provides wheelchair fitting, repair workshop, peer mobility mentoring, and accessible housing advice.",
    },
    services: {
      mn: ["Тэргэнцэр тохируулга ба засвар", "Бие даан зорчих сургалт", "Эрх зүй ба ажил хөдөлмөрийн дэмжлэг"],
      en: ["Wheelchair fitting & repair", "Independent mobility training", "Employment & rights advocacy"],
    },
    accessibilityFeatures: {
      mn: ["100% саадгүй 1-р давхар", "Өргөн ариун цэврийн өрөө", "Тэргэнцрийн зогсоол"],
      en: ["Step-free ground floor", "Accessible restrooms", "Dedicated accessible parking"],
    },
    phone: "+976 7015-3309",
    hours: { mn: "Даваа–Баасан 09:30–17:30", en: "Mon–Fri 09:30–17:30" },
    mapPoint: { x: 511, y: 191 },
    ubPoint: { x: 375, y: 185 },
  },
  {
    id: "ub-khanuul-autism",
    name: {
      mn: "Аутизм ба Хөгжлийн Дэмжлэгийн Төв (Хан-Уул)",
      en: "Autism & Neurodevelopmental Support Center (Khan-Uul)",
    },
    category: "children",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Хан-Уул дүүрэг",
      en: "Ulaanbaatar · Khan-Uul District",
    },
    address: {
      mn: "Хан-Уул дүүрэг, 15-р хороо, Чингисийн өргөн чөлөө",
      en: "15th Khoroo, Khan-Uul District, Chinggis Avenue",
    },
    shortDescription: {
      mn: "Аутизмын хүрээний болон оюуны онцлогтой хүүхэд, залууст зөөлөн орчинд зан үйл, харилцааны засал хийдэг.",
      en: "Calm sensory-safe center supporting children and youth with autism and neurodevelopmental needs.",
    },
    services: {
      mn: ["Харилцаа ба зан үйлийн засал", "Мэдрэхүйн өрөөний дэмжлэг", "Гэр бүлийн зөвлөгөө"],
      en: ["Communication & behavioral therapy", "Sensory integration rooms", "Parent peer circles"],
    },
    accessibilityFeatures: {
      mn: ["Дуу чимээ тусгаарлалт", "Зөөлөн өнгөтэй тайван орчин", "Газрын түвшний орох хаалга"],
      en: ["Acoustic noise-dampening", "Low-glare calm palette", "Zero-step entrance"],
    },
    phone: "+976 7711-2840",
    hours: { mn: "Даваа–Бямба 09:00–17:00", en: "Mon–Sat 09:00–17:00" },
    mapPoint: { x: 504, y: 196 },
    ubPoint: { x: 245, y: 245 },
  },
  {
    id: "ub-nalaikh-baganuur",
    name: {
      mn: "Налайх ба Багануур Дүүргийн Сэргээн Засах Салбар",
      en: "Nalaikh & Baganuur Community Rehabilitation Branch",
    },
    category: "rehabilitation",
    region: "ulaanbaatar",
    isUlaanbaatar: true,
    aimagOrDistrict: {
      mn: "Улаанбаатар · Налайх дүүрэг",
      en: "Ulaanbaatar · Nalaikh District",
    },
    address: {
      mn: "Налайх дүүрэг, 2-р хороо, Эмнэлгийн цогцолборын дэргэд",
      en: "2nd Khoroo, Nalaikh District, beside District Health Complex",
    },
    shortDescription: {
      mn: "Алслагдсан дүүргийн иргэдэд гэрээр сэргээн засах зөвлөгөө, туслах хэрэгсэл олгох дэмжлэг үзүүлдэг.",
      en: "Serves eastern outer districts with outpatient physiotherapy, assistive device loans, and home-care outreach.",
    },
    services: {
      mn: ["Физик эмчилгээ", "Туслах хэрэгсэл түр олгох", "Гэрээр эргэх үйлчилгээ"],
      en: ["Outpatient physiotherapy", "Assistive device lending", "Home-visit care team"],
    },
    accessibilityFeatures: {
      mn: ["Өргөн налуу зам", "Амархан уншигдах хаяг", "Тэргэнцэртэй хүрэх зогсоол"],
      en: ["Wide entry ramp", "Large high-contrast signage", "Accessible drop-off zone"],
    },
    phone: "+976 7023-4190",
    hours: { mn: "Даваа–Баасан 08:30–17:00", en: "Mon–Fri 08:30–17:00" },
    mapPoint: { x: 525, y: 196 },
    ubPoint: { x: 430, y: 230 },
  },

  // ALL 21 AIMAGS OF MONGOLIA
  {
    id: "aimag-darkhan",
    name: {
      mn: "Дархан-Уул Аймгийн Хөгжлийн Бэрхшээлтэй Хүний Хөгжлийн Төв",
      en: "Darkhan-Uul Aimag Disability Development Center",
    },
    category: "regional",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Дархан-Уул аймаг · Дархан хот", en: "Darkhan-Uul Aimag · Darkhan" },
    address: { mn: "Шинэ Дархан, 9-р баг, Нийгмийн хамгааллын өргөн чөлөө", en: "9th Bag, New Darkhan, Social Protection Avenue" },
    shortDescription: {
      mn: "Дархан хот болон ойролцоох сумдын иргэдэд хөдөлгөөн засал, хүүхдийн хөгжил, хөдөлмөр эрхлэлтийн тусламж үзүүлдэг.",
      en: "Modern northern regional center delivering physical therapy, pediatric care, and employment coaching.",
    },
    services: {
      mn: ["Сэргээн засах дасгал", "Хүүхдийн хөгжлийн өрөө", "Жижиг дунд бизнес зөвлөгөө"],
      en: ["Rehabilitation exercise hall", "Child development room", "Livelihood & job coaching"],
    },
    accessibilityFeatures: {
      mn: ["Цахилгаан шат ба налуу зам", "Дохионы хэлний орчуулагч", "Брайль самбар"],
      en: ["Elevator & ramps", "Sign language staff", "Braille directory board"],
    },
    phone: "+976 7037-5120",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 478, y: 142 },
  },
  {
    id: "aimag-orkhon",
    name: {
      mn: "Орхон Аймгийн «Итгэл» Сэргээн Засах, Дэмжих Төв",
      en: "Orkhon Aimag 'Itgel' Rehabilitation Center (Erdenet)",
    },
    category: "rehabilitation",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Орхон аймаг · Эрдэнэт хот", en: "Orkhon Aimag · Erdenet" },
    address: { mn: "Баян-Өндөр сум, Согоот баг, Эрдэнэт төв", en: "Sogoot Bag, Bayan-Undur Soum, Erdenet" },
    shortDescription: {
      mn: "Эрдэнэт хотын хөгжлийн бэрхшээлтэй иргэдэд усан засал, протезийн засвар, өдөр өнжүүлэх үйлчилгээ үзүүлдэг.",
      en: "Full-service center in Erdenet offering hydro-rehab, mobility aid repair, and adult day programs.",
    },
    services: {
      mn: ["Сэргээн засах эмчилгээ", "Өдөр өнжүүлэх хөтөлбөр", "Туслах хэрэгслийн үйлчилгээ"],
      en: ["Medical rehabilitation", "Adult & youth day center", "Mobility aid adjustments"],
    },
    accessibilityFeatures: {
      mn: ["Түшлэгтэй өргөн шат", "Саадгүй ариун цэврийн өрөө", "Тэргэнцрийн оролт"],
      en: ["Wide double-rail paths", "Accessible washrooms", "Step-free entry"],
    },
    phone: "+976 7035-8410",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 446, y: 156 },
  },
  {
    id: "aimag-selenge",
    name: {
      mn: "Сэлэнгэ Аймгийн Дэмжлэг ба Халамжийн Төв",
      en: "Selenge Aimag Support & Care Center (Sukhbaatar)",
    },
    category: "regional",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Сэлэнгэ аймаг · Сүхбаатар хот", en: "Selenge Aimag · Sukhbaatar" },
    address: { mn: "Сүхбаатар сум, 4-р баг, Төв талбайн баруун талд", en: "4th Bag, Sukhbaatar Soum, West of Central Square" },
    shortDescription: {
      mn: "Сэлэнгэ аймгийн иргэдэд хараа, сонсголын туслах хэрэгсэл, нийгмийн халамжийн зөвлөгөө олгодог.",
      en: "Connects families across northern soums to assistive devices, disability benefits, and therapy.",
    },
    services: {
      mn: ["Туслах хэрэгсэл олголт", "Халамж ба тэтгэмжийн зөвлөгөө", "Сэргээн засах кабинет"],
      en: ["Assistive equipment distribution", "Welfare & rights counseling", "Physiotherapy room"],
    },
    accessibilityFeatures: {
      mn: ["Налуу зам", "Түргэн тусламжийн дуудлага", "Тод хаягжуулалт"],
      en: ["Entry ramp", "Priority front desk", "High-contrast signs"],
    },
    phone: "+976 7036-2290",
    hours: { mn: "Даваа–Баасан 09:00–17:30", en: "Mon–Fri 09:00–17:30" },
    mapPoint: { x: 486, y: 118 },
  },
  {
    id: "aimag-tuv",
    name: {
      mn: "Төв Аймгийн Хүүхэд, Гэр Бүлийн Хүртээмжийн Төв",
      en: "Tuv Aimag Inclusive Family & Rehabilitation Hub (Zuunmod)",
    },
    category: "regional",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Төв аймаг · Зуунмод хот", en: "Tuv Aimag · Zuunmod" },
    address: { mn: "Зуунмод сум, Номт баг, Аймгийн нэгдсэн эмнэлгийн дэргэд", en: "Nomt Bag, Zuunmod Soum, near Aimag Hospital" },
    shortDescription: {
      mn: "Төв аймгийн сумдаас ирэх иргэдэд явуулын ба суурин сэргээн засах эмчилгээ, хүүхдийн хөгжлийн үйлчилгээ үзүүлдэг.",
      en: "Provides clinic and mobile outreach rehabilitation for families living across Tuv Aimag.",
    },
    services: {
      mn: ["Явуулын сэргээн засах баг", "Хүүхдийн хэл ба хөдөлгөөн засал", "Эцэг эхийн зөвлөгөө"],
      en: ["Mobile rural outreach team", "Child speech & motor therapy", "Caregiver support"],
    },
    accessibilityFeatures: {
      mn: ["1-р давхрын саадгүй орц", "Зөөлөн суудалтай хүлээлгийн хэсэг", "Өргөн хаалга"],
      en: ["Ground-floor barrier-free entry", "Restful waiting area", "Wide doorways"],
    },
    phone: "+976 7027-3450",
    hours: { mn: "Даваа–Баасан 08:30–17:00", en: "Mon–Fri 08:30–17:00" },
    mapPoint: { x: 484, y: 214 },
  },
  {
    id: "aimag-arkhangai",
    name: {
      mn: "Архангай Аймгийн Хөгжлийн Бэрхшээлтэй Хүний Төв",
      en: "Arkhangai Aimag Disability Support Center (Tsetserleg)",
    },
    category: "regional",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Архангай аймаг · Цэцэрлэг хот", en: "Arkhangai Aimag · Tsetserleg" },
    address: { mn: "Эрдэнэбулган сум, 2-р баг, Булган уулын өвөрт", en: "2nd Bag, Erdenebulgan Soum, Tsetserleg" },
    shortDescription: {
      mn: "Хангайн бүсийн иргэдэд физик эмчилгээ, хараагүйчүүдийн болон дүлий иргэдийн уулзалтын орчин бүрдүүлдэг.",
      en: "Regional hub in Tsetserleg supporting physical therapy, peer groups, and rural assistive aid.",
    },
    services: {
      mn: ["Физик ба зүү эмчилгээ", "Нийгмийн ажилтны зөвлөгөө", "Хүүхдийн тоглоомын засал"],
      en: ["Physical & traditional therapy", "Social worker advocacy", "Play therapy for children"],
    },
    accessibilityFeatures: {
      mn: ["Налуу шат", "Түшлэгтэй коридор", "Ариун цэврийн тусгай өрөө"],
      en: ["Access ramp", "Hallway grab bars", "Adapted restroom"],
    },
    phone: "+976 7033-2815",
    hours: { mn: "Даваа–Баасан 09:00–17:30", en: "Mon–Fri 09:00–17:30" },
    mapPoint: { x: 356, y: 196 },
  },
  {
    id: "aimag-uvurkhangai",
    name: {
      mn: "Өвөрхангай Аймгийн «Өршөөл» Сэргээн Засах Төв",
      en: "Uvurkhangai Aimag Rehabilitation Center (Arvaikheer)",
    },
    category: "rehabilitation",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Өвөрхангай аймаг · Арвайхээр хот", en: "Uvurkhangai Aimag · Arvaikheer" },
    address: { mn: "Арвайхээр сум, 5-р баг, Халамжийн төвийн байр", en: "5th Bag, Arvaikheer Soum, Welfare Complex" },
    shortDescription: {
      mn: "Өвөрхангай аймгийн хүүхэд, ахмад болон хөгжлийн бэрхшээлтэй иргэдэд сэргээн засах, сургалт явуулдаг.",
      en: "Serves Arvaikheer and nearby soums with physiotherapy, daily living workshops, and mobility loans.",
    },
    services: {
      mn: ["Хөдөлгөөн засал", "Хөдөлмөрийн чадвар сэргээх сургалт", "Гэрээр туслах үйлчилгээ"],
      en: ["Physical therapy", "Life-skills training", "Home support visits"],
    },
    accessibilityFeatures: {
      mn: ["Тэргэнцрийн налуу зам", "Энгийн ойлгомжтой чиглүүлэгч", "Өргөн үүд"],
      en: ["Wheelchair ramp", "Clear pictorial signs", "Wide entrance"],
    },
    phone: "+976 7032-4911",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 398, y: 256 },
  },
  {
    id: "aimag-bulgan",
    name: {
      mn: "Булган Аймгийн Хөгжлийн Бэрхшээлтэй Иргэдийн Төв",
      en: "Bulgan Aimag Community Disability Center",
    },
    category: "regional",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Булган аймаг · Булган хот", en: "Bulgan Aimag · Bulgan" },
    address: { mn: "Булган сум, 3-р баг, Найрамдлын гудамж", en: "3rd Bag, Bulgan Soum, Nairamdal Street" },
    shortDescription: {
      mn: "Булган аймгийн иргэдэд эрүүл мэндийн зөвлөгөө, сэргээн засах гимнастик, олон нийтийн дэмжлэг үзүүлдэг.",
      en: "Community resource center offering gentle rehab exercise, peer support, and benefit applications.",
    },
    services: {
      mn: ["Эмчилгээний биеийн тамир", "Бүртгэл ба халамжийн тусламж", "Сайн дурын тусламж"],
      en: ["Therapeutic gymnastics", "Benefit registration help", "Peer volunteer network"],
    },
    accessibilityFeatures: {
      mn: ["Тэгш шалтай 1-р давхар", "Шатны бариул", "Тод гэрэл"],
      en: ["Level ground floor", "Stair handrails", "Bright clear lighting"],
    },
    phone: "+976 7034-2108",
    hours: { mn: "Даваа–Баасан 09:00–17:00", en: "Mon–Fri 09:00–17:00" },
    mapPoint: { x: 422, y: 148 },
  },
  {
    id: "aimag-khuvsgul",
    name: {
      mn: "Хөвсгөл Аймгийн Сэргээн Засах, Хүртээмжийн Төв",
      en: "Khuvsgul Aimag Rehabilitation & Inclusion Center (Murun)",
    },
    category: "regional",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Хөвсгөл аймаг · Мөрөн хот", en: "Khuvsgul Aimag · Murun" },
    address: { mn: "Мөрөн сум, 8-р баг, Эрүүл мэндийн гудамж", en: "8th Bag, Murun Soum, Health Street" },
    shortDescription: {
      mn: "Хөвсгөл аймгийн 23 сумын хүүхэд, насанд хүрэгчдэд физик эмчилгээ, хүүхдийн хөгжил, туслах хэрэгсэл олгодог.",
      en: "Supports all 23 soums of Khuvsgul with physical rehabilitation, child early intervention, and aids.",
    },
    services: {
      mn: ["Хүүхдийн хөгжлийн үнэлгээ", "Физик эмчилгээ ба массаж", "Зөөлөн сургалтын өрөө"],
      en: ["Child development screening", "Physiotherapy & massage", "Sensory learning room"],
    },
    accessibilityFeatures: {
      mn: ["Дулаан налуу зам", "Ариун цэврийн тусгай өрөө", "Дохионы хэлний анхан шатны ажилтан"],
      en: ["Heated enclosed ramp", "Accessible restroom", "Basic sign-trained staff"],
    },
    phone: "+976 7038-4510",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 332, y: 102 },
  },
  {
    id: "aimag-bayankhongor",
    name: {
      mn: "Баянхонгор Аймгийн Хөгжлийн Бэрхшээлтэй Хүний Төв",
      en: "Bayankhongor Aimag Disability Support Hub",
    },
    category: "regional",
    region: "central",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Баянхонгор аймаг · Баянхонгор хот", en: "Bayankhongor Aimag · Bayankhongor" },
    address: { mn: "Баянхонгор сум, Номгон баг, Соёлын өргөн чөлөө", en: "Nomgon Bag, Bayankhongor Soum, Culture Avenue" },
    shortDescription: {
      mn: "Баянхонгор аймгийн иргэдэд сэргээн засах дасгал, бүтээлч урлан, орон нутгийн дэмжлэг үзүүлдэг.",
      en: "Offers physical therapy, adaptive crafts workshop, and direct social welfare guidance.",
    },
    services: {
      mn: ["Дасгал ба физик засал", "Гар урлал ба ажлын байр", "Эрхийн зөвлөгөө"],
      en: ["Rehab exercise therapy", "Adaptive crafts workshop", "Rights & welfare advice"],
    },
    accessibilityFeatures: {
      mn: ["Налуу шат", "Тэргэнцрийн оролт", "Том үсэгтэй самбар"],
      en: ["Entry ramp", "Wheelchair accessible halls", "Large-print info boards"],
    },
    phone: "+976 7044-2790",
    hours: { mn: "Даваа–Баасан 09:00–17:30", en: "Mon–Fri 09:00–17:30" },
    mapPoint: { x: 312, y: 274 },
  },

  // WESTERN AIMAGS
  {
    id: "aimag-bayan-ulgii",
    name: {
      mn: "Баян-Өлгий Аймгийн Хөгжлийн Бэрхшээлтэй Иргэдийн Төв",
      en: "Bayan-Ulgii Aimag Inclusive Support Center (Ulgii)",
    },
    category: "regional",
    region: "west",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Баян-Өлгий аймаг · Өлгий хот", en: "Bayan-Ulgii Aimag · Ulgii" },
    address: { mn: "Өлгий сум, 3-р баг, Ховд голын эрэг орчим", en: "3rd Bag, Ulgii Soum, near Khovd River" },
    shortDescription: {
      mn: "Казах болон Монгол хэл дээр зөвлөгөө өгч, хүүхдийн хөгжил, сэргээн засах, хараа сонсголын дэмжлэг үзүүлдэг.",
      en: "Bilingual Kazakh/Mongolian support center offering rehab therapy, child care, and assistive aid access.",
    },
    services: {
      mn: ["Сэргээн засах өрөө", "Хүүхэд ба гэр бүлийн зөвлөгөө", "Казах, Монгол хэлний дэмжлэг"],
      en: ["Rehab therapy room", "Child & family counseling", "Kazakh & Mongolian staff"],
    },
    accessibilityFeatures: {
      mn: ["Газрын түвшний хаалга", "Хүртээмжтэй ариун цэврийн өрөө", "Хүлээлгийн сандал"],
      en: ["Step-free entrance", "Accessible toilet", "Ergonomic seating"],
    },
    phone: "+976 7042-3180",
    hours: { mn: "Даваа–Баасан 09:00–17:30", en: "Mon–Fri 09:00–17:30" },
    mapPoint: { x: 92, y: 145 },
  },
  {
    id: "aimag-uvs",
    name: {
      mn: "Увс Аймгийн Сэргээн Засах, Дэмжих Төв",
      en: "Uvs Aimag Rehabilitation & Care Center (Ulaangom)",
    },
    category: "regional",
    region: "west",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Увс аймаг · Улаангом хот", en: "Uvs Aimag · Ulaangom" },
    address: { mn: "Улаангом сум, 6-р баг, Төв цэнгэлдэхийн дэргэд", en: "6th Bag, Ulaangom Soum, near Central Stadium" },
    shortDescription: {
      mn: "Увс аймгийн иргэдэд физик эмчилгээ, хөдөлгөөний туслах хэрэгсэл, хүүхдийн хөгжлийн дэмжлэг үзүүлдэг.",
      en: "Western regional resource providing physiotherapy, mobility equipment loans, and pediatric therapy.",
    },
    services: {
      mn: ["Физик ба дулаан эмчилгээ", "Тэргэнцэр ба таяг олгох", "Хүүхдийн сургалт"],
      en: ["Physio & heat therapy", "Wheelchair & crutch loans", "Inclusive child sessions"],
    },
    accessibilityFeatures: {
      mn: ["Налуу шат", "Түшлэгтэй зам", "Тод тэмдэглэгээ"],
      en: ["Ramped entrance", "Handrail corridors", "Clear visual markers"],
    },
    phone: "+976 7045-2614",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 158, y: 118 },
  },
  {
    id: "aimag-khovd",
    name: {
      mn: "Ховд Аймгийн Баруун Бүсийн Сэргээн Засах Төв",
      en: "Khovd Western Regional Rehabilitation Center",
    },
    category: "rehabilitation",
    region: "west",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Ховд аймаг · Ховд хот", en: "Khovd Aimag · Khovd" },
    address: { mn: "Жаргалант сум, Буянт баг, Бүсийн оношилгоо эмчилгээний төвийн дэргэд", en: "Buyant Bag, Jargalant Soum, beside Regional Diagnostic Center" },
    shortDescription: {
      mn: "Баруун 5 аймгийн иргэдэд протез ортопед, хөдөлгөөн засал, сонсгол харааны үнэлгээ хийдэг бүсийн том төв.",
      en: "Major western regional center offering orthotics, physical rehab, and vision/hearing assessments.",
    },
    services: {
      mn: ["Бүсийн протез засвар", "Сэргээн засах хэвтэн эмчлүүлэх тасаг", "Дохионы хэлний сургалт"],
      en: ["Regional orthotic workshop", "Inpatient rehabilitation wing", "Sign language workshops"],
    },
    accessibilityFeatures: {
      mn: ["Лифт ба өргөн налуу зам", "Брайль хаяг", "Товгор зам"],
      en: ["Elevator & wide ramps", "Braille room numbers", "Tactile paving"],
    },
    phone: "+976 7043-3905",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 150, y: 208 },
  },
  {
    id: "aimag-zavkhan",
    name: {
      mn: "Завхан Аймгийн «Энэрэл» Хөгжлийн Төв",
      en: "Zavkhan Aimag 'Enerel' Disability Center (Uliastai)",
    },
    category: "regional",
    region: "west",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Завхан аймаг · Улиастай хот", en: "Zavkhan Aimag · Uliastai" },
    address: { mn: "Улиастай сум, Жинст баг, Халамжийн гудамж", en: "Jinst Bag, Uliastai Soum, Welfare Street" },
    shortDescription: {
      mn: "Завхан аймгийн хөгжлийн бэрхшээлтэй иргэдэд сэтгэл зүйн зөвлөгөө, хөдөлгөөн засал, гэрээр асрах тусламж үзүүлдэг.",
      en: "Supports Uliastai and mountain soums with counseling, gentle physical rehab, and caregiver training.",
    },
    services: {
      mn: ["Сэтгэл зүй ба нийгмийн дэмжлэг", "Дасгал хөдөлгөөн", "Сумдын явуулын баг"],
      en: ["Psychological & peer support", "Guided movement therapy", "Rural soum outreach"],
    },
    accessibilityFeatures: {
      mn: ["Налуу шат", "Түшлэгтэй суудал", "Тод хаяг"],
      en: ["Entry ramp", "Supportive seating", "High-contrast signs"],
    },
    phone: "+976 7046-2477",
    hours: { mn: "Даваа–Баасан 09:00–17:30", en: "Mon–Fri 09:00–17:30" },
    mapPoint: { x: 245, y: 168 },
  },
  {
    id: "aimag-govi-altai",
    name: {
      mn: "Говь-Алтай Аймгийн Сэргээн Засах, Дэмжих Төв",
      en: "Govi-Altai Aimag Support & Rehabilitation Center (Altai)",
    },
    category: "regional",
    region: "west",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Говь-Алтай аймаг · Алтай хот", en: "Govi-Altai Aimag · Altai" },
    address: { mn: "Есөнбулаг сум, Баяншанд баг, Эмнэлгийн гудамж", en: "Bayanshand Bag, Yesunbulag Soum, Hospital Street" },
    shortDescription: {
      mn: "Говь-Алтай аймгийн иргэдэд физик эмчилгээ, туслах хэрэгслийн хангамж, хүүхдийн хэл заслын үйлчилгээ хүргэдэг.",
      en: "Delivers physiotherapy, mobility supplies, and children's speech support across Govi-Altai.",
    },
    services: {
      mn: ["Физик ба хөдөлмөр засал", "Хүүхдийн хэл засал", "Халамжийн зөвлөгөө"],
      en: ["Physical & occupational care", "Speech therapy", "Benefits assistance"],
    },
    accessibilityFeatures: {
      mn: ["Саадгүй орох хаалга", "Ариун цэврийн тусгай өрөө", "Гэрэлтэй коридор"],
      en: ["Zero-step door", "Accessible washroom", "Well-lit corridors"],
    },
    phone: "+976 7048-2190",
    hours: { mn: "Даваа–Баасан 09:00–17:00", en: "Mon–Fri 09:00–17:00" },
    mapPoint: { x: 222, y: 268 },
  },

  // GOBI / SOUTHERN AIMAGS
  {
    id: "aimag-omnogovi",
    name: {
      mn: "Өмнөговь Аймгийн «Говийн Нар» Сэргээн Засах Төв",
      en: "Omnogovi Aimag 'Gobi Sun' Rehabilitation Center (Dalanzadgad)",
    },
    category: "rehabilitation",
    region: "south",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Өмнөговь аймаг · Даланзадгад хот", en: "Omnogovi Aimag · Dalanzadgad" },
    address: { mn: "Даланзадгад сум, 4-р баг, Хөгжлийн гудамж", en: "4th Bag, Dalanzadgad Soum, Development Street" },
    shortDescription: {
      mn: "Өмнөд говийн бүсийн хамгийн том сэргээн засах төв — усан засал, хүүхдийн анги, ажлын байрны сургалттай.",
      en: "Southern Gobi's premier center featuring hydrotherapy, inclusive children's classes, and job training.",
    },
    services: {
      mn: ["Усан ба физик эмчилгээ", "Хүүхдийн мэдрэхүйн анги", "Ажлын байр бэлтгэх урлан"],
      en: ["Hydro & physical therapy", "Sensory kids classroom", "Vocational workshop"],
    },
    accessibilityFeatures: {
      mn: ["Бүрэн тэргэнцрийн хүртээмж", "Дохионы хэлний орчуулагч", "Сэрүүцүүлэгчтэй амралтын өрөө"],
      en: ["Full wheelchair access", "Sign interpreter available", "Climate-controlled rest area"],
    },
    phone: "+976 7053-3720",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 442, y: 374 },
  },
  {
    id: "aimag-dundgovi",
    name: {
      mn: "Дундговь Аймгийн Хөгжлийн Бэрхшээлтэй Хүний Төв",
      en: "Dundgovi Aimag Disability Support Center (Mandalgovi)",
    },
    category: "regional",
    region: "south",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Дундговь аймаг · Мандалговь хот", en: "Dundgovi Aimag · Mandalgovi" },
    address: { mn: "Сайнцагаан сум, 7-р баг, Энхтайваны гудамж", en: "7th Bag, Saintsagaan Soum, Peace Street" },
    shortDescription: {
      mn: "Дундговь аймгийн иргэдэд хөдөлгөөн засал, туслах хэрэгслийн зөвлөгөө, ахмадын дэмжлэг үзүүлдэг.",
      en: "Community center in Mandalgovi offering physical rehab, assistive aids, and elder mobility support.",
    },
    services: {
      mn: ["Хөдөлгөөн засал", "Таяг ба тэргэнцрийн зөвлөгөө", "Олон нийтийн бүлэг"],
      en: ["Movement therapy", "Mobility aid fitting", "Community peer group"],
    },
    accessibilityFeatures: {
      mn: ["Налуу орц", "Зөөлөн гэрэл", "Өргөн шат"],
      en: ["Ramped entrance", "Low-glare lighting", "Wide passages"],
    },
    phone: "+976 7059-2504",
    hours: { mn: "Даваа–Баасан 09:00–17:00", en: "Mon–Fri 09:00–17:00" },
    mapPoint: { x: 482, y: 294 },
  },
  {
    id: "aimag-dornogovi",
    name: {
      mn: "Дорноговь Аймгийн Хүртээмж ба Сэргээн Засах Төв",
      en: "Dornogovi Aimag Inclusion & Rehab Center (Sainshand)",
    },
    category: "regional",
    region: "south",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Дорноговь аймаг · Сайншанд хот", en: "Dornogovi Aimag · Sainshand" },
    address: { mn: "Сайншанд сум, 3-р баг, Төмөр замын өртөөний ойролцоо", en: "3rd Bag, Sainshand Soum, near Railway Station" },
    shortDescription: {
      mn: "Сайншанд болон Замын-Үүд чиглэлийн иргэдэд сэргээн засах, хүүхдийн хөгжил, зөвлөгөө үзүүлдэг төв.",
      en: "Accessible hub serving Sainshand and southeastern railway towns with therapy and family support.",
    },
    services: {
      mn: ["Сэргээн засах дасгал", "Хүүхдийн хөгжлийн дэмжлэг", "Мэргэжлийн сургалт"],
      en: ["Rehab exercise therapy", "Child development care", "Skills workshops"],
    },
    accessibilityFeatures: {
      mn: ["Өргөн налуу зам", "Тусгай ариун цэврийн өрөө", "Тэргэнцэртэй оролт"],
      en: ["Wide access ramp", "Accessible washroom", "Step-free lobby"],
    },
    phone: "+976 7052-3318",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 572, y: 314 },
  },
  {
    id: "aimag-govisumber",
    name: {
      mn: "Говьсүмбэр Аймгийн Хамтын Дэмжлэгийн Төв",
      en: "Govisumber Aimag Mutual Support Center (Choir)",
    },
    category: "regional",
    region: "south",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Говьсүмбэр аймаг · Чойр хот", en: "Govisumber Aimag · Choir" },
    address: { mn: "Сүмбэр сум, 1-р баг, Төв цэцэрлэгт хүрээлэнгийн дэргэд", en: "1st Bag, Sumber Soum, beside Central Park" },
    shortDescription: {
      mn: "Чойр хотын хөгжлийн бэрхшээлтэй иргэдэд өдрийн сургалт, физик засал, халамжийн тусламж хүргэдэг.",
      en: "Warm local hub in Choir providing daily support sessions, physiotherapy, and benefits guidance.",
    },
    services: {
      mn: ["Физик эмчилгээ", "Өдрийн клуб ба сургалт", "Эрүүл мэндийн зөвлөгөө"],
      en: ["Physiotherapy", "Day club & learning", "Health check referrals"],
    },
    accessibilityFeatures: {
      mn: ["1-р давхрын саадгүй зам", "Шатны бариул", "Тусгай зогсоол"],
      en: ["Ground-floor access", "Handrails", "Accessible parking"],
    },
    phone: "+976 7054-2095",
    hours: { mn: "Даваа–Баасан 09:00–17:00", en: "Mon–Fri 09:00–17:00" },
    mapPoint: { x: 546, y: 238 },
  },

  // EASTERN AIMAGS
  {
    id: "aimag-khentii",
    name: {
      mn: "Хэнтий Аймгийн Сэргээн Засах, Хөгжлийн Төв",
      en: "Khentii Aimag Rehabilitation & Development Center (Chinggis)",
    },
    category: "regional",
    region: "east",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Хэнтий аймаг · Чингис хот", en: "Khentii Aimag · Chinggis City" },
    address: { mn: "Хэрлэн сум, 1-р баг, Хэрлэн голын хойд гудамж", en: "1st Bag, Kherlen Soum, North Kherlen Street" },
    shortDescription: {
      mn: "Хэнтий аймгийн иргэдэд хөдөлгөөн засал, хүүхдийн хөгжлийн өрөө, хараа сонсголын зөвлөгөө үзүүлдэг.",
      en: "Serves Khentii families with rehabilitation therapy, child play rooms, and vision/hearing referrals.",
    },
    services: {
      mn: ["Сэргээн засах засал", "Хүүхдийн хөгжлийн анги", "Хөдөлмөр эрхлэлтийн тусламж"],
      en: ["Physical rehabilitation", "Child development room", "Job placement support"],
    },
    accessibilityFeatures: {
      mn: ["Налуу шат", "Тод хаяг", "Тэргэнцэрт тохиромжтой ариун цэврийн өрөө"],
      en: ["Entry ramp", "High-contrast labels", "Wheelchair washroom"],
    },
    phone: "+976 7056-3122",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 586, y: 186 },
  },
  {
    id: "aimag-sukhbaatar",
    name: {
      mn: "Сүхбаатар Аймгийн Хөгжлийн Бэрхшээлтэй Хүний Төв",
      en: "Sukhbaatar Aimag Disability Support Hub (Baruun-Urt)",
    },
    category: "regional",
    region: "east",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Сүхбаатар аймаг · Баруун-Урт хот", en: "Sukhbaatar Aimag · Baruun-Urt" },
    address: { mn: "Баруун-Урт сум, 4-р баг, Төв номын сангийн дэргэд", en: "4th Bag, Baruun-Urt Soum, near Public Library" },
    shortDescription: {
      mn: "Баруун-Урт болон тал нутгийн сумдын иргэдэд физик эмчилгээ, сэтгэл зүйн дэмжлэг, туслах хэрэгсэл олгодог.",
      en: "Provides physical therapy, counseling, and mobility equipment support for eastern steppe communities.",
    },
    services: {
      mn: ["Физик ба зүү эмчилгээ", "Туслах хэрэгслийн сан", "Өрхийн зөвлөгөө"],
      en: ["Physio & acupuncture", "Mobility aid bank", "Family guidance"],
    },
    accessibilityFeatures: {
      mn: ["Саадгүй орох зам", "Түшлэгтэй коридор", "Дуут хонх"],
      en: ["Step-free entry", "Corridor handrails", "Assistive call bell"],
    },
    phone: "+976 7051-2840",
    hours: { mn: "Даваа–Баасан 09:00–17:30", en: "Mon–Fri 09:00–17:30" },
    mapPoint: { x: 656, y: 264 },
  },
  {
    id: "aimag-dornod",
    name: {
      mn: "Дорнод Аймгийн Зүүн Бүсийн Сэргээн Засах Төв",
      en: "Dornod Eastern Regional Rehabilitation Center (Choibalsan)",
    },
    category: "rehabilitation",
    region: "east",
    isUlaanbaatar: false,
    aimagOrDistrict: { mn: "Дорнод аймаг · Чойбалсан хот", en: "Dornod Aimag · Choibalsan" },
    address: { mn: "Хэрлэн сум, 7-р баг, Бүсийн эмнэлгийн цогцолбор", en: "7th Bag, Kherlen Soum, Regional Hospital Campus" },
    shortDescription: {
      mn: "Зүүн бүсийн хамгийн том сэргээн засах төв — протез засвар, усан засал, дохионы хэлний орчуулгатай.",
      en: "Major eastern regional center featuring orthotics repair, hydrotherapy, and sign language assistance.",
    },
    services: {
      mn: ["Бүсийн сэргээн засах тасаг", "Протез ба ортопед зөвлөгөө", "Хүүхдийн хөгжил ба хэл засал"],
      en: ["Regional rehab clinic", "Prosthetics & orthotics care", "Child speech & motor therapy"],
    },
    accessibilityFeatures: {
      mn: ["Цахилгаан шат", "Товгор зам ба брайль", "Тэргэнцрийн өргөн налуу зам"],
      en: ["Elevator access", "Tactile floor & Braille", "Wide wheelchair ramps"],
    },
    phone: "+976 7058-4200",
    hours: { mn: "Даваа–Баасан 08:30–17:30", en: "Mon–Fri 08:30–17:30" },
    mapPoint: { x: 688, y: 158 },
  },
];
