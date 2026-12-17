import { HandSignEntry } from "../types";

export const HAND_SIGN_DICTIONARY: HandSignEntry[] = [
  {
    id: "sign-hello",
    word: { mn: "Сайн уу / Сайн байна уу", en: "Hello" },
    category: "greetings",
    handShape: {
      mn: "Баруун гарын алгыг нээлттэй, хуруунуудыг нийлүүлнэ.",
      en: "Open flat palm, fingers together.",
    },
    movementStep: {
      mn: "Дух эсвэл мөрний түвшинд барьж зөөлөн урагш болон хажуу тийш даллана.",
      en: "Raise near forehead or shoulder and give a gentle outward wave.",
    },
    usageTip: {
      mn: "Инээмсэглэл болон харцны холбоотой хамт хэрэглээрэй.",
      en: "Pair with warm eye contact and a welcoming smile.",
    },
    illustration: "wave",
  },
  {
    id: "sign-thank-you",
    word: { mn: "Баярлалаа", en: "Thank you" },
    category: "greetings",
    handShape: {
      mn: "Хуруунуудыг тэгш нийлүүлсэн нээлттэй алга.",
      en: "Flat open hand with fingers together.",
    },
    movementStep: {
      mn: "Хурууны үзүүрийг эрүүнд хүргээд урагш зөөлөн буулгана.",
      en: "Touch fingertips lightly to your chin, then move hand forward and down.",
    },
    usageTip: {
      mn: "Хоёр гараараа хийвэл илүү хүндэтгэлтэй утга илэрхийлнэ.",
      en: "Use both hands to express deeper gratitude.",
    },
    illustration: "thank_you",
  },
  {
    id: "sign-help",
    word: { mn: "Туслаач / Тусламж", en: "Help / Please assist" },
    category: "help",
    handShape: {
      mn: "Нэг гар эрхий хуруу дээш харсан нударга, нөгөө гар дэлгэсэн алга.",
      en: "One hand in a thumbs-up fist resting on the other open palm.",
    },
    movementStep: {
      mn: "Доод алгаараа дээд гараа хамтад нь дээш өргөнө.",
      en: "Lift both hands upward together smoothly.",
    },
    usageTip: {
      mn: "Өөрөөсөө хэн нэгэнд туслах бол дохиог тухайн хүн рүү чиглүүлнэ.",
      en: "Move toward the person if offering help; toward yourself if asking.",
    },
    illustration: "help",
  },
  {
    id: "sign-water",
    word: { mn: "Ус", en: "Water" },
    category: "daily",
    handShape: {
      mn: "Долоовор, дунд, ядам 3 хурууг дээш гаргана (W хэлбэр).",
      en: "Three middle fingers raised in a 'W' handshape.",
    },
    movementStep: {
      mn: "Долоовор хурууны ирмэгийг эрүүндээ 2 удаа зөөлөн хүргэнэ.",
      en: "Tap the side of your index finger lightly against your chin twice.",
    },
    usageTip: {
      mn: "Төвүүдэд ус авах эсвэл амрах үед хамгийн их хэрэглэгдэнэ.",
      en: "Useful when requesting drinking water at clinics or centers.",
    },
    illustration: "water",
  },
  {
    id: "sign-doctor",
    word: { mn: "Эмч / Эмнэлэг", en: "Doctor / Medical" },
    category: "health",
    handShape: {
      mn: "Хуруунуудыг бага зэрэг муруйлган нийлүүлсэн гар.",
      en: "Slightly curved fingers held together.",
    },
    movementStep: {
      mn: "Нөгөө гарынхаа бугуйн судасны хэсэг дээр 2 удаа зөөлөн дарна.",
      en: "Tap gently twice on the inner wrist of your other hand (pulse check).",
    },
    usageTip: {
      mn: "Эмнэлгийн тусламж эсвэл сэргээн засах эмч хайх үед ашиглана.",
      en: "Use when asking to see a physician or therapist.",
    },
    illustration: "doctor",
  },
  {
    id: "sign-center",
    word: { mn: "Төв / Дэмжлэгийн байр", en: "Center / Building" },
    category: "health",
    handShape: {
      mn: "Хоёр гарын алгыг нээж хурууны үзүүрүүдийг өөд өөдөөс нь харуулна.",
      en: "Both open palms facing diagonally inward.",
    },
    movementStep: {
      mn: "Хурууны үзүүрүүдийг дээш нь нийлүүлж дээвэр хэлбэр үүсгээд доошлуулна.",
      en: "Touch fingertips together like a roof peak, then trace walls downward.",
    },
    usageTip: {
      mn: "Барилга болон сэргээн засах төвийн байршил асуухад тохиромжтой.",
      en: "Helps ask where a support center building is located.",
    },
    illustration: "center",
  },
  {
    id: "sign-pain",
    word: { mn: "Өвдөж байна", en: "Pain / Hurts" },
    category: "help",
    handShape: {
      mn: "Хоёр гарын долоовор хурууг сунгаж өөд өөдөөс нь чиглүүлнэ.",
      en: "Both index fingers extended pointing toward each other.",
    },
    movementStep: {
      mn: "Өвдөж буй хэсгийн ойролцоо хуруунуудыг ээлжлэн 2–3 удаа ойртуулна.",
      en: "Jab both index fingers toward each other near the sore area.",
    },
    usageTip: {
      mn: "Эмч, сэргээн засалчид өвдөлтийн байршлыг хурдан ойлгуулна.",
      en: "Point near the exact body area to show where it hurts.",
    },
    illustration: "pain",
  },
  {
    id: "sign-understand",
    word: { mn: "Ойлголоо", en: "Understand" },
    category: "greetings",
    handShape: {
      mn: "Гар атгаастай байснаа долоовор хурууг дээш гозойлгоно.",
      en: "Closed fist flicking open into a raised index finger.",
    },
    movementStep: {
      mn: "Духны хажууд барьж долоовор хурууг дээш хурдан тэнийлгэнэ.",
      en: "Hold near temple and flick your index finger upward.",
    },
    usageTip: {
      mn: "Хэрэв ойлгоогүй бол толгойгоо сэгсэрч ижил дохиог удаан үзүүлнэ.",
      en: "Shake your head gently with the same sign to mean 'I don't understand'.",
    },
    illustration: "understand",
  },
  {
    id: "sign-no-hear",
    word: { mn: "Би сонсохгүй / Сонсгол сул", en: "Deaf / Hard of hearing" },
    category: "help",
    handShape: {
      mn: "Долоовор хуруу тэгш сунгасан.",
      en: "Extended index finger.",
    },
    movementStep: {
      mn: "Чихний хэсэгт хүргээд, дараа нь амны булан руу шилжүүлнэ.",
      en: "Touch lightly near your ear, then move to the corner of your mouth.",
    },
    usageTip: {
      mn: "Бичиж эсвэл дохиогоор харилцахыг хүсэж буйгаа илэрхийлнэ.",
      en: "Signals clearly that written text or sign language is preferred.",
    },
    illustration: "no_hear",
  },
  {
    id: "sign-no-see",
    word: { mn: "Хараагүй / Сул хараатай", en: "Blind / Low vision" },
    category: "help",
    handShape: {
      mn: "Долоовор болон дунд хурууг бага зэрэг нугалсан (V хэлбэр).",
      en: "Index and middle fingers slightly bent in a 'V'.",
    },
    movementStep: {
      mn: "Нүдний өмнө барьж, дараа нь алгаа хаах мэт зөөлөн буулгана.",
      en: "Bring bent two fingers gently down toward your eyes.",
    },
    usageTip: {
      mn: "Харааны хөтөч эсвэл дуут тайлбар хүсэх үед хэрэглээрэй.",
      en: "Used when requesting verbal guidance or audio materials.",
    },
    illustration: "no_see",
  },
  {
    id: "sign-wheelchair",
    word: { mn: "Тэргэнцэр / Налуу зам", en: "Wheelchair / Ramp" },
    category: "health",
    handShape: {
      mn: "Хоёр гарын долоовор хурууг хагас дугуй хэлбэртэй барина.",
      en: "Both index fingers curved as if holding wheel rims.",
    },
    movementStep: {
      mn: "Биеийн хоёр хажууд жижиг тойрог эргүүлж дугуй түрэх мэт хөдөлгөнө.",
      en: "Trace small forward circles at your sides like rolling wheels.",
    },
    usageTip: {
      mn: "Налуу зам эсвэл тэргэнцэрт тохиромжтой хаалга асуухад хэрэглэнэ.",
      en: "Helpful when asking for step-free access or elevator routes.",
    },
    illustration: "wheelchair",
  },
  {
    id: "sign-family",
    word: { mn: "Гэр бүл", en: "Family" },
    category: "daily",
    handShape: {
      mn: "Хоёр гарын эрхий болон долоовор хурууг тойрог нийлүүлнэ.",
      en: "Thumb and index finger touching in a circle on both hands.",
    },
    movementStep: {
      mn: "Урдаа нийлүүлж байгаад тойрог зурж бие бие рүүгээ эргүүлж нийлүүлнэ.",
      en: "Start hands together in front, sweep outward in a circle until pinky sides meet.",
    },
    usageTip: {
      mn: "Гэр бүлийн гишүүнтэйгээ хамт ирснээ тайлбарлахад хэрэглэнэ.",
      en: "Useful when introducing or asking about family members.",
    },
    illustration: "family",
  },
  {
    id: "sign-where",
    word: { mn: "Хаана вэ?", en: "Where?" },
    category: "daily",
    handShape: {
      mn: "Долоовор хурууг дээш чиглүүлнэ.",
      en: "Single raised index finger.",
    },
    movementStep: {
      mn: "Долоовор хурууг зүүн баруун тийш зөөлөн сэгсэрнэ, хөмсгөө бага зэрэг зангидна.",
      en: "Shake raised index finger side-to-side with a curious facial expression.",
    },
    usageTip: {
      mn: "Орох хаалга, ариун цэврийн өрөө, бүртгэлийн ширээ асуухад хэрэглэнэ.",
      en: "Great for asking where the desk, ramp, or restroom is.",
    },
    illustration: "where",
  },
  {
    id: "sign-yes",
    word: { mn: "Тийм", en: "Yes" },
    category: "greetings",
    handShape: {
      mn: "Гарыг зөөлөн атгасан нударга.",
      en: "Closed gentle fist.",
    },
    movementStep: {
      mn: "Толгой дохих мэт бугуйгаараа дээш доош 2 удаа дохино.",
      en: "Nod your fist up and down at the wrist twice.",
    },
    usageTip: {
      mn: "Энгийн бөгөөд хүн бүрд шууд ойлгогдох дохио.",
      en: "Clear universal confirmation gesture.",
    },
    illustration: "yes",
  },
  {
    id: "sign-no",
    word: { mn: "Үгүй", en: "No" },
    category: "greetings",
    handShape: {
      mn: "Долоовор, дунд хуруу болон эрхий хурууг сунгана.",
      en: "Index and middle fingers extended opposite the thumb.",
    },
    movementStep: {
      mn: "Эдгээр хуруунуудыг эрхий хуруутайгаа 2 удаа хавсран нийлүүлнэ.",
      en: "Tap index and middle fingers together onto the thumb twice.",
    },
    usageTip: {
      mn: "Зөөлөн толгой сэгсрэлттэй хослуулан хэрэглэнэ.",
      en: "Pair with a gentle head shake for clarity.",
    },
    illustration: "no",
  },
  {
    id: "sign-good",
    word: { mn: "Сайн / Сайхан", en: "Good / Fine" },
    category: "greetings",
    handShape: {
      mn: "Нээлттэй тэгш алга.",
      en: "Flat open hand.",
    },
    movementStep: {
      mn: "Эрүүнээс эхлэн нөгөө нээлттэй алган дээр зөөлөн тавина.",
      en: "Touch fingers to chin, then bring palm smoothly down onto your other palm.",
    },
    usageTip: {
      mn: "Биеийн байдал болон сэтгэгдлээ илэрхийлэхэд ээлтэй дохио.",
      en: "Expresses comfort, wellness, or satisfaction.",
    },
    illustration: "good",
  },
  {
    id: "sign-calm",
    word: { mn: "Тайван / Санаа бүү зов", en: "Calm / Take it easy" },
    category: "help",
    handShape: {
      mn: "Хоёр гарын алга доош харсан нээлттэй.",
      en: "Both open palms facing downward.",
    },
    movementStep: {
      mn: "Цээжний түвшнээс доош аажмаар зөөлөн буулгана.",
      en: "Lower both palms slowly downward from chest level.",
    },
    usageTip: {
      mn: "Сандарсан эсвэл ядарсан хүнийг тайвшруулахад тусална.",
      en: "Reassuring gesture to help someone feel safe and unhurried.",
    },
    illustration: "calm",
  },
  {
    id: "sign-wait",
    word: { mn: "Хүлээгээрэй / Түр азнаарай", en: "Wait a moment" },
    category: "daily",
    handShape: {
      mn: "Хоёр гарын алга дээш харсан, хуруунууд бага зэрэг салангид.",
      en: "Both palms facing upward with fingers gently relaxed.",
    },
    movementStep: {
      mn: "Хоёр гарын хуруунуудыг ээлжлэн зөөлөн хөдөлгөнө.",
      en: "Wiggle fingers gently in place for a second.",
    },
    usageTip: {
      mn: "Бүртгэл эсвэл орчуулагч ирэх хооронд ойлгуулахад эвтэйхэн.",
      en: "Polite way to show someone an interpreter or staff member is coming.",
    },
    illustration: "wait",
  },
];
