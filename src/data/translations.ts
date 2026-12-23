export type Lang = 'hi' | 'en';

export interface BilingualProgram {
  id: string;
  index: string;
  categoryKey: 'education' | 'health' | 'food' | 'women';
  category: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  summary: Record<Lang, string>;
  fullDescription: Record<Lang, string>;
  location: Record<Lang, string>;
  beneficiaries: Record<Lang, string>;
  schedule: Record<Lang, string>;
  image: string;
  imageAlt: Record<Lang, string>;
  objectives: Record<Lang, string[]>;
  suggestedAmount: number;
}

export interface BilingualReport {
  id: string;
  year: string;
  title: Record<Lang, string>;
  status: Record<Lang, string>;
  taxDue: Record<Lang, string>;
  filedDate: Record<Lang, string>;
  auditorNote: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
}

export interface BilingualTrustee {
  name: Record<Lang, string>;
  role: Record<Lang, string>;
  bio: Record<Lang, string>;
  photo?: string;
}

export const TRUST_CORE = {
  logo: '/src/assets/images/ihwct_round_logo_1798029878175.jpg',
  heroImage: '/src/assets/images/trust_hero_education_1798029786470.jpg',
  campusImage: '/src/assets/images/trust_campus_library_1798029791250.jpg',
  presidentPhoto: '/assets/aistudio/17980325713681315135814599390660_6a7314e3.jpg',
  upiQrImage: '/assets/aistudio/Image_December_23__2026_at_6_53_PM_a4d97edd',
  phone: '+91 93891 18777',
  upiId: '7007843224m@pnb',
  panNumber: 'AACTI0541C',
  section12A: 'AACTI0541CE20231',
  section80G: 'AACTI0541CF20231',
  csrNumber: 'CSR00052333',
  accountName: 'INTERNATIONAL HUMAN WELFARE CHARITABLE TRUST',
};

export const TRUST_TEXT: Record<
  Lang,
  {
    name: string;
    altName: string;
    tagline: string;
    heroKicker: string;
    heroHeadline: string;
    heroBodyPrefix: string;
    heroBodySuffix: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroImageAlt: string;
    campusImageAlt: string;
    campusCaption: string;
    nav: {about: string; programs: string; transparency: string; contact: string; donate: string};
    menuOpen: string;
    menuClose: string;
    close: string;
    copy: string;
    copied: string;
    impactMetrics: {value: string; label: string; context: string}[];
    programsKicker: string;
    programsTitle: string;
    filterAll: string;
    filterAria: string;
    readMore: string;
    supportShort: string;
    modalProgramLabel: string;
    modalLocation: string;
    modalBeneficiaries: string;
    modalSchedule: string;
    modalObjectives: string;
    modalSuggestedAmount: string;
    modalSupportBtn: string;
    aboutKicker: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    aboutQuote: string;
    emblemTitle: string;
    emblemDesc: string;
    emblemDownload: string;
    emblemAlt: string;
    leadershipKicker: string;
    leadershipTitle: string;
    volunteerLink: string;
    officeHeading: string;
    address: string;
    officePost: string;
    officeHours: string;
    presidentLabel: string;
    presidentName: string;
    testimonials: {quote: string; name: string; role: string; location: string}[];
    transKicker: string;
    transTitle: string;
    transDesc: string;
    regCardTitle: string;
    regRows: {key: string; label: string; val: string; note: string}[];
    allocationTitle: string;
    allocationSub: string;
    allocationAria: string;
    allocations: {label: string; percent: number; colorClass: string}[];
    itrListTitle: string;
    itrDateLabel: string;
    itrTaxLabel: string;
    viewSummary: string;
    reportModalKicker: string;
    reportStatus: string;
    reportTaxDue: string;
    reportFiledDate: string;
    reportHighlights: string;
    regShortLabel: string;
    supportKicker: string;
    supportTitle: string;
    supportDesc: string;
    tabDonate: string;
    tabVolunteer: string;
    tabAria: string;
    donateFormTitle: string;
    donateFormSub: string;
    freqOneTime: string;
    freqMonthly: string;
    causeLabel: string;
    causeGeneral: string;
    amountLabel: string;
    customAmountPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    emailLabel: string;
    panLabel: string;
    payModeLabel: string;
    payModes: {value: 'UPI' | 'बैंक हस्तांतरण' | 'अन्य सहयोग'; label: string}[];
    submitDonatePrefix: string;
    submitDonateSuffix: string;
    errMinAmount: string;
    errDonorName: string;
    errPhone: string;
    errPan: string;
    volFormTitle: string;
    volFormSub: string;
    volNamePlaceholder: string;
    volCityLabel: string;
    volCityPlaceholder: string;
    volInterestLabel: string;
    volInterests: string[];
    volAvailLabel: string;
    volAvails: string[];
    volSubmit: string;
    errVolName: string;
    errVolCity: string;
    volSuccess: (name: string, id: string) => string;
    upiCardTitle: string;
    upiCardDesc: string;
    upiQrAlt: string;
    merchantLabel: string;
    bankLabel: string;
    bankName: string;
    upiIdLabel: string;
    verifiedNote: string;
    savedReceiptsTitle: string;
    savedVolsTitle: string;
    viewBtn: string;
    receiptTitle: string;
    receiptRegPrefix: string;
    receiptRecorded: string;
    receiptNo: string;
    receiptDate: string;
    receiptDonor: string;
    receiptCause: string;
    receiptType: string;
    receiptPan: string;
    receiptTotal: string;
    receiptNote: string;
    receiptPrint: string;
    footerLinksTitle: string;
    footerDonateLink: string;
    footerVolunteerLink: string;
    footerDownloadLogo: string;
    footerContactTitle: string;
    footerCopyright: string;
    footerRegLine: string;
  }
> = {
  hi: {
    name: 'इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट',
    altName: 'International Human Welfare Charitable Trust',
    tagline: 'मानव सेवा, शिक्षा, स्वास्थ्य और स्वावलंबन के लिए समर्पित पंजीकृत धर्मार्थ न्यास',
    heroKicker: 'पंजीकृत धर्मार्थ न्यास · स्थापना 21 मई 2022 · प्रयागराज, उ.प्र. · 12A, 80G व CSR-1 प्रमाणित',
    heroHeadline: 'शिक्षा, स्वास्थ्य और सेवा से सशक्त मानव समाज का निर्माण',
    heroBodyPrefix: 'इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट',
    heroBodySuffix:
      'समाज के प्रत्येक जरूरतमंद वर्ग तक गुणवत्तापूर्ण शिक्षा, सुलभ स्वास्थ्य सेवा, पौष्टिक भोजन और महिला स्वावलंबन पहुँचाने के लिए निरंतर कार्यरत है।',
    heroPrimaryCta: 'सहयोग राशि चुनें',
    heroSecondaryCta: 'हमारे प्रकल्प देखें',
    heroImageAlt: 'ट्रस्ट के शिक्षा केंद्र में शिक्षिका के साथ पढ़ते हुए उत्साहित बच्चे',
    campusImageAlt: 'नीम के वृक्षों की छांव में स्थित ट्रस्ट का सामुदायिक पुस्तकालय और सेवा परिसर',
    campusCaption:
      'चित्र 01 — ट्रस्ट द्वारा संचालित सामुदायिक अध्ययन कक्ष एवं खुले आंगन वाला पुस्तकालय परिसर।',
    nav: {
      about: 'हमारे बारे में',
      programs: 'प्रकल्प',
      transparency: 'पारदर्शिता',
      contact: 'संपर्क',
      donate: 'सहयोग करें',
    },
    menuOpen: 'मेनू खोलें',
    menuClose: 'मेनू बंद करें',
    close: 'बंद करें',
    copy: 'कॉपी',
    copied: 'कॉपी हुआ',
    impactMetrics: [
      {value: '18,500+', label: 'कुल लाभार्थी परिवार', context: 'वर्ष 2022 से 2026 के मध्य'},
      {value: '14', label: 'सक्रिय सेवा केंद्र', context: 'शिक्षा, स्वास्थ्य व प्रशिक्षण'},
      {value: '92%', label: 'प्रत्यक्ष जनकल्याण व्यय', context: 'लक्ष्यित सेवा अनुपात'},
      {value: '100%', label: 'आयकर छूट पात्रता', context: 'आयकर धारा 80G प्रमाणित'},
    ],
    programsKicker: 'प्रमुख सेवा कार्य',
    programsTitle: 'हमारे सक्रिय जनकल्याण प्रकल्प',
    filterAll: 'सभी',
    filterAria: 'प्रकल्प श्रेणी फ़िल्टर',
    readMore: 'विस्तार से पढ़ें',
    supportShort: 'सहयोग करें',
    modalProgramLabel: 'प्रकल्प विवरण',
    modalLocation: 'कार्य क्षेत्र',
    modalBeneficiaries: 'प्रभाव / लाभार्थी',
    modalSchedule: 'समय-सारणी',
    modalObjectives: 'प्रमुख उद्देश्य एवं गतिविधियाँ',
    modalSuggestedAmount: 'अनुशंसित सहयोग राशि',
    modalSupportBtn: 'इस प्रकल्प में सहयोग करें',
    aboutKicker: 'हमारा परिचय एवं संकल्प',
    aboutTitle: 'मानवता, करुणा और स्वावलंबन का साझा प्रयास',
    aboutP1:
      'इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट (International Human Welfare Charitable Trust) की स्थापना वर्ष 2022 में इस विश्वास के साथ हुई कि समाज का वास्तविक विकास तभी संभव है जब अंतिम पंक्ति में खड़े व्यक्ति तक शिक्षा, स्वास्थ्य और सम्मानजनक आजीविका के अवसर पहुँचें।',
    aboutP2:
      'हम किसी भी धर्म, जाति या क्षेत्र के भेदभाव के बिना, स्थानीय समुदायों और समर्पित स्वयंसेवकों के साथ मिलकर स्थायी समाधान गढ़ने का प्रयास करते हैं — ताकि सहायता निर्भरता नहीं, बल्कि आत्मनिर्भरता का आधार बने।',
    aboutQuote:
      '“सेवा केवल दान देने का कार्य नहीं, बल्कि प्रत्येक मनुष्य के आत्मसम्मान और उज्ज्वल भविष्य में विश्वास रखने की जीवन-पद्धति है।”',
    emblemTitle: 'आधिकारिक गोल प्रतीक चिन्ह',
    emblemDesc:
      'इस गोल चिन्ह में दोनों हाथ मानव करुणा के, पृथ्वी की रेखाएं वैश्विक कल्याण की और उभरता हुआ कमल शिक्षा व नवजीवन का प्रतीक है।',
    emblemDownload: 'गोल लोगो डाउनलोड करें',
    emblemAlt: 'इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट का आधिकारिक गोल लोगो',
    leadershipKicker: 'संस्थागत नेतृत्व',
    leadershipTitle: 'अध्यक्ष एवं न्यासी मंडल',
    volunteerLink: 'स्वयंसेवक बनकर जुड़ें',
    officeHeading: 'पंजीकृत मुख्य कार्यालय',
    address: '165/8, आजाद नगर, साउथ मलाका, प्रयागराज, उत्तर प्रदेश, भारत — 211003',
    officePost: 'प्रयाग महिला विद्यापीठ S.O., प्रयागराज (इलाहाबाद), उ.प्र. — 211003',
    officeHours: 'सोमवार से शनिवार · प्रातः 9:30 से सायं 6:00 बजे तक',
    presidentLabel: 'अध्यक्ष',
    presidentName: 'आनंद देव जी महाराज',
    testimonials: [
      {
        quote:
          'पहले मेरी बेटी को आठवीं के बाद पढ़ाई छोड़नी पड़ सकती थी। विद्या ज्योति केंद्र की निःशुल्क कक्षाओं और किताबों के सहयोग से अब वह दसवीं में उत्कृष्ट अंक लाकर नर्सिंग की तैयारी कर रही है।',
        name: 'कविता देवी',
        role: 'अभिभावक · लाभार्थी परिवार',
        location: 'बस्ती विकास केंद्र, क्षेत्र-2',
      },
      {
        quote:
          'छह महीने के सिलाई प्रशिक्षण के बाद आज मैं अपने घर से ही परिधान सिलाई का काम कर रही हूँ। इससे मेरे परिवार की मासिक आय स्थिर हुई है और मुझे नया आत्मविश्वास मिला है।',
        name: 'मीना कुमारी',
        role: 'पूर्व प्रशिक्षु · स्वावलंबन केंद्र',
        location: 'सामुदायिक प्रशिक्षण प्रकोष्ठ',
      },
    ],
    transKicker: 'वित्तीय शुचिता एवं उत्तरदायित्व',
    transTitle: 'पूर्ण पारदर्शिता एवं पंजीकरण विवरण',
    transDesc:
      'ट्रस्ट के सभी पंजीकरण, आयकर प्रमाण पत्र और वार्षिक रिटर्न (ITR-7) विवरण यहाँ सार्वजनिक रूप से उपलब्ध हैं ताकि सहयोगियों का विश्वास सदैव अटूट रहे।',
    regCardTitle: 'पंजीकरण एवं आयकर प्रमाण पत्र',
    regRows: [
      {
        key: 'reg',
        label: 'ट्रस्ट डीड पंजीकरण',
        val: '255/22 (प्रयागराज सदर, उ.प्र.)',
        note: '20 मई 2022 · Article 64(A) Trust',
      },
      {
        key: 'pan',
        label: 'पैन संख्या (PAN)',
        val: 'AACTI0541C',
        note: 'गठन तिथि: 21 मई 2022',
      },
      {
        key: '12a',
        label: 'आयकर धारा 12A (Form 10AC)',
        val: 'AACTI0541CE20231',
        note: '28 अप्रैल 2023 · वैध: AY 2024–25 से 2026–27',
      },
      {
        key: '80g',
        label: 'आयकर धारा 80G (Form 10AC)',
        val: 'AACTI0541CF20231',
        note: '28 अप्रैल 2023 · वैध: AY 2026–27 तक',
      },
      {
        key: 'csr',
        label: 'CSR-1 पंजीकरण संख्या',
        val: 'CSR00052333',
        note: '24 अप्रैल 2023 · ROC-Delhi (SRN: F60696564)',
      },
    ],
    allocationTitle: 'सहयोग राशि का उपयोग',
    allocationSub: 'सेवा प्रकल्पों हेतु निर्धारित अनुपात',
    allocationAria: 'सहयोग राशि वितरण ग्राफ',
    allocations: [
      {label: 'शिक्षा एवं पुस्तकालय', percent: 42, colorClass: 'bg-[#14532D]'},
      {label: 'स्वास्थ्य एवं चिकित्सा शिविर', percent: 31, colorClass: 'bg-[#2C6E49]'},
      {label: 'अन्न सेवा एवं महिला स्वावलंबन', percent: 19, colorClass: 'bg-[#785328]'},
      {label: 'प्रशासनिक एवं लेखा व्यय', percent: 8, colorClass: 'bg-[#9CA39C]'},
    ],
    itrListTitle: 'सत्यापित आयकर रिटर्न (ITR-7) अभिलेख',
    itrDateLabel: 'दाखिल तिथि',
    itrTaxLabel: 'कर देयता',
    viewSummary: 'सारांश देखें',
    reportModalKicker: 'आयकर अनुपालन विवरण',
    reportStatus: 'रिटर्न स्थिति',
    reportTaxDue: 'कर देयता',
    reportFiledDate: 'दाखिल तिथि',
    reportHighlights: 'मुख्य अनुपालन बिंदु',
    regShortLabel: 'पंजीकरण संख्या',
    supportKicker: 'सहभागिता एवं योगदान',
    supportTitle: 'समाज सेवा के इस संकल्प में सहभागी बनें',
    supportDesc:
      'आपका प्रत्येक छोटा-बड़ा योगदान किसी बच्चे की शिक्षा, किसी बुजुर्ग के उपचार अथवा किसी परिवार के सम्मानजनक जीवन में सीधा परिवर्तन लाता है।',
    tabDonate: 'आर्थिक सहयोग',
    tabVolunteer: 'स्वयंसेवक बनें',
    tabAria: 'सहभागिता प्रकार',
    donateFormTitle: 'सहयोग संकल्प प्रपत्र',
    donateFormSub: 'प्रपत्र जमा करते ही तुरंत डिजिटल पावती (रसीद) प्राप्त करें।',
    freqOneTime: 'एक बार',
    freqMonthly: 'मासिक',
    causeLabel: 'सहयोग हेतु प्रकल्प चुनें',
    causeGeneral: 'सभी जनकल्याण प्रकल्प (सामान्य निधि)',
    amountLabel: 'सहयोग राशि चुनें (₹ में)',
    customAmountPlaceholder: 'अथवा अपनी इच्छानुसार राशि दर्ज करें (जैसे ₹1500)',
    nameLabel: 'पूरा नाम',
    namePlaceholder: 'आपका शुभ नाम',
    phoneLabel: 'मोबाइल नंबर',
    emailLabel: 'ईमेल (वैकल्पिक)',
    panLabel: 'पैन संख्या (80G छूट हेतु, वैकल्पिक)',
    payModeLabel: 'भुगतान का माध्यम',
    payModes: [
      {value: 'UPI', label: 'UPI'},
      {value: 'बैंक हस्तांतरण', label: 'बैंक हस्तांतरण'},
      {value: 'अन्य सहयोग', label: 'अन्य सहयोग'},
    ],
    submitDonatePrefix: 'की डिजिटल संकल्प पावती बनाएं',
    submitDonateSuffix: '',
    errMinAmount: 'कृपया कम से कम ₹100 की सहयोग राशि दर्ज करें।',
    errDonorName: 'कृपया सहयोगी का पूरा नाम दर्ज करें।',
    errPhone: 'कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।',
    errPan: 'कृपया सही पैन (PAN) प्रारूप दर्ज करें, जैसे ABCDE1234F।',
    volFormTitle: 'स्वयंसेवक पंजीकरण प्रपत्र',
    volFormSub: 'अपना समय और कौशल समाज की भलाई में साझा करने के लिए हमारे परिवार से जुड़ें।',
    volNamePlaceholder: 'आपका नाम',
    volCityLabel: 'शहर / क्षेत्र',
    volCityPlaceholder: 'उदा. प्रयागराज, वाराणसी, लखनऊ',
    volInterestLabel: 'सेवा कार्य में रुचि',
    volInterests: [
      'शिक्षा एवं शिक्षण',
      'स्वास्थ्य शिविर समन्वय',
      'अन्नपूर्णा रसोई सेवा',
      'महिला प्रशिक्षण सहयोग',
      'डिजिटल एवं लेखा सहयोग',
    ],
    volAvailLabel: 'उपलब्ध समय',
    volAvails: [
      'सप्ताहांत (शनिवार-रविवार)',
      'साप्ताहिक (2–4 घंटे)',
      'विशेष शिविर एवं अभियान',
      'ऑनलाइन / घर से सहयोग',
    ],
    volSubmit: 'स्वयंसेवक के रूप में पंजीकरण करें',
    errVolName: 'कृपया अपना पूरा नाम दर्ज करें।',
    errVolCity: 'कृपया अपने शहर या क्षेत्र का नाम लिखें।',
    volSuccess: (name, id) =>
      `धन्यवाद ${name} जी! आपका स्वयंसेवक पंजीकरण (${id}) सफलतापूर्वक दर्ज हो गया है।`,
    upiCardTitle: 'सीधा UPI सहयोग (स्कैन एवं भुगतान)',
    upiCardDesc:
      'BHIM, Google Pay, PhonePe, Paytm अथवा किसी भी UPI ऐप से सीधे ट्रस्ट के आधिकारिक खाते में सहयोग करें।',
    upiQrAlt: 'इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट — पंजाब नेशनल बैंक UPI QR कोड',
    merchantLabel: 'मर्चेंट / खाता धारक का नाम',
    bankLabel: 'बैंक',
    bankName: 'पंजाब नेशनल बैंक (PNB)',
    upiIdLabel: 'आधिकारिक UPI आईडी',
    verifiedNote:
      'ऊपर दिया गया PNB UPI QR कोड और पंजीकरण संख्याएं (PAN, 12A, 80G, CSR-1 व ITR-7) ट्रस्ट के वास्तविक दस्तावेजों से सत्यापित हैं।',
    savedReceiptsTitle: 'आपकी सहेजी गई संकल्प पावतियाँ',
    savedVolsTitle: 'आपके दर्ज पंजीकरण',
    viewBtn: 'देखें',
    receiptTitle: 'इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट',
    receiptRegPrefix: 'पंजीकरण',
    receiptRecorded: 'सहयोग संकल्प पावती दर्ज हो गई है',
    receiptNo: 'पावती क्रमांक',
    receiptDate: 'तिथि',
    receiptDonor: 'सहयोगी का नाम',
    receiptCause: 'प्रकल्प / उद्देश्य',
    receiptType: 'सहयोग का प्रकार',
    receiptPan: 'पैन (80G छूट हेतु)',
    receiptTotal: 'कुल संकल्पित राशि',
    receiptNote:
      'कृपया ध्यान दें: यह एक प्रारंभिक डिजिटल सहयोग संकल्प पावती है। बैंक या UPI के माध्यम से राशि हस्तांतरण की पुष्टि होने के उपरांत ट्रस्ट कार्यालय द्वारा अधिकृत हस्ताक्षरयुक्त 80G प्रमाण पत्र जारी किया जाएगा।',
    receiptPrint: 'पावती प्रिंट / सेव करें',
    footerLinksTitle: 'प्रमुख लिंक',
    footerDonateLink: 'आर्थिक सहयोग करें',
    footerVolunteerLink: 'स्वयंसेवक बनें',
    footerDownloadLogo: 'ट्रस्ट का गोल लोगो डाउनलोड करें',
    footerContactTitle: 'संपर्क एवं कार्यालय',
    footerCopyright: 'सर्वाधिकार सुरक्षित',
    footerRegLine: 'PAN: AACTI0541C · 80G: AACTI0541CF20231 · CSR: CSR00052333',
  },
  en: {
    name: 'International Human Welfare Charitable Trust',
    altName: 'इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट',
    tagline: 'A registered charitable trust dedicated to human welfare, education, healthcare, and self-reliance',
    heroKicker: 'Registered Charitable Trust · Est. 21 May 2022 · Prayagraj, UP · 12A, 80G & CSR-1 Certified',
    heroHeadline: 'Building an Empowered Society Through Education, Healthcare, and Service',
    heroBodyPrefix: 'International Human Welfare Charitable Trust',
    heroBodySuffix:
      'works continuously to deliver quality education, accessible healthcare, nutritious meals, and women’s empowerment to underserved communities.',
    heroPrimaryCta: 'Make a Contribution',
    heroSecondaryCta: 'Explore Programs',
    heroImageAlt: 'Cheerful children studying with their teacher at the trust community learning center',
    campusImageAlt: 'Trust community library and courtyard campus shaded by neem trees',
    campusCaption:
      'Fig. 01 — Community study hall and open-courtyard library campus operated for public welfare.',
    nav: {
      about: 'About',
      programs: 'Programs',
      transparency: 'Transparency',
      contact: 'Contact',
      donate: 'Donate',
    },
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    close: 'Close',
    copy: 'Copy',
    copied: 'Copied',
    impactMetrics: [
      {value: '18,500+', label: 'Families Reached', context: 'Between 2022 and 2026'},
      {value: '14', label: 'Active Service Centers', context: 'Education, health & training'},
      {value: '92%', label: 'Direct Welfare Allocation', context: 'Target program spending'},
      {value: '100%', label: 'Tax Exemption Eligibility', context: 'Section 80G approved'},
    ],
    programsKicker: 'Core Initiatives',
    programsTitle: 'Our Active Welfare Programs',
    filterAll: 'All',
    filterAria: 'Filter programs by category',
    readMore: 'Read Details',
    supportShort: 'Support',
    modalProgramLabel: 'Program Details',
    modalLocation: 'Coverage Area',
    modalBeneficiaries: 'Impact / Reach',
    modalSchedule: 'Schedule',
    modalObjectives: 'Key Objectives & Activities',
    modalSuggestedAmount: 'Suggested Contribution',
    modalSupportBtn: 'Support This Program',
    aboutKicker: 'About Us & Mission',
    aboutTitle: 'A Shared Commitment to Humanity, Compassion, and Self-Reliance',
    aboutP1:
      'International Human Welfare Charitable Trust (इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट) was founded in 2022 with the conviction that true social progress happens only when education, healthcare, and dignified livelihoods reach every last family.',
    aboutP2:
      'Without distinction of religion, caste, or region, we partner with local communities and dedicated volunteers to build lasting solutions so support fosters independence rather than dependency.',
    aboutQuote:
      '“Service is not merely an act of giving, but a way of affirming every human being’s dignity and future.”',
    emblemTitle: 'Official Circular Emblem',
    emblemDesc:
      'In this circular seal, the two hands represent human compassion, the globe lines signify global welfare, and the rising lotus symbolizes education and renewed hope.',
    emblemDownload: 'Download Round Logo',
    emblemAlt: 'Official circular logo of International Human Welfare Charitable Trust',
    leadershipKicker: 'Institutional Leadership',
    leadershipTitle: 'President & Board of Trustees',
    volunteerLink: 'Join as a Volunteer',
    officeHeading: 'Registered Head Office',
    address: '165/8, Azad Nagar, South Malaka, Prayagraj, Uttar Pradesh, India — 211003',
    officePost: 'Prayag Mahila Vidyapith S.O., Prayagraj (Allahabad), UP — 211003',
    officeHours: 'Monday to Saturday · 9:30 AM to 6:00 PM',
    presidentLabel: 'President',
    presidentName: 'Anand Dev Ji Maharaj',
    testimonials: [
      {
        quote:
          'Earlier my daughter might have had to leave school after class 8. With free classes and books from Vidya Jyoti Center, she scored well in class 10 and is now preparing for nursing.',
        name: 'Kavita Devi',
        role: 'Parent · Beneficiary Family',
        location: 'Community Center, Sector-2',
      },
      {
        quote:
          'After six months of tailoring training, I now work from home stitching garments. It has stabilized our family’s monthly income and given me lasting confidence.',
        name: 'Meena Kumari',
        role: 'Former Trainee · Swavalamban Center',
        location: 'Community Skill Unit',
      },
    ],
    transKicker: 'Governance & Accountability',
    transTitle: 'Full Transparency & Registration Records',
    transDesc:
      'All trust registrations, tax exemption certificates, and annual ITR-7 filings are published openly so every supporter can verify our credentials with confidence.',
    regCardTitle: 'Registrations & Tax Certificates',
    regRows: [
      {
        key: 'reg',
        label: 'Trust Deed Registration',
        val: '255/22 (Prayagraj Sadar, UP)',
        note: '20 May 2022 · Article 64(A) Trust',
      },
      {
        key: 'pan',
        label: 'PAN Number',
        val: 'AACTI0541C',
        note: 'Formation Date: 21 May 2022',
      },
      {
        key: '12a',
        label: 'Section 12A (Form 10AC)',
        val: 'AACTI0541CE20231',
        note: '28 Apr 2023 · Valid: AY 2024–25 to 2026–27',
      },
      {
        key: '80g',
        label: 'Section 80G (Form 10AC)',
        val: 'AACTI0541CF20231',
        note: '28 Apr 2023 · Valid: up to AY 2026–27',
      },
      {
        key: 'csr',
        label: 'CSR-1 Registration Number',
        val: 'CSR00052333',
        note: '24 Apr 2023 · ROC-Delhi (SRN: F60696564)',
      },
    ],
    allocationTitle: 'Fund Utilization Target',
    allocationSub: 'Planned allocation across welfare programs',
    allocationAria: 'Fund utilization bar chart',
    allocations: [
      {label: 'Education & Library', percent: 42, colorClass: 'bg-[#14532D]'},
      {label: 'Healthcare & Medical Camps', percent: 31, colorClass: 'bg-[#2C6E49]'},
      {label: 'Food Service & Women Empowerment', percent: 19, colorClass: 'bg-[#785328]'},
      {label: 'Administration & Compliance', percent: 8, colorClass: 'bg-[#9CA39C]'},
    ],
    itrListTitle: 'Verified Income Tax Return (ITR-7) Filings',
    itrDateLabel: 'Filed',
    itrTaxLabel: 'Tax Payable',
    viewSummary: 'View Summary',
    reportModalKicker: 'Tax Compliance Summary',
    reportStatus: 'Filing Status',
    reportTaxDue: 'Tax Payable',
    reportFiledDate: 'Date Filed',
    reportHighlights: 'Key Compliance Points',
    regShortLabel: 'Registration',
    supportKicker: 'Participate & Support',
    supportTitle: 'Join Our Mission of Public Welfare',
    supportDesc:
      'Every contribution — large or small — directly supports a child’s education, a senior’s medical care, or a family’s path toward dignity and self-reliance.',
    tabDonate: 'Donate',
    tabVolunteer: 'Volunteer',
    tabAria: 'Participation type',
    donateFormTitle: 'Contribution Pledge Form',
    donateFormSub: 'Generate an instant digital pledge receipt after submitting the form.',
    freqOneTime: 'One-Time',
    freqMonthly: 'Monthly',
    causeLabel: 'Select Program to Support',
    causeGeneral: 'All Welfare Programs (General Fund)',
    amountLabel: 'Select Contribution Amount (₹)',
    customAmountPlaceholder: 'Or enter a custom amount (e.g. ₹1500)',
    nameLabel: 'Full Name',
    namePlaceholder: 'Your full name',
    phoneLabel: 'Mobile Number',
    emailLabel: 'Email (Optional)',
    panLabel: 'PAN Number (for 80G receipt, Optional)',
    payModeLabel: 'Payment Method',
    payModes: [
      {value: 'UPI', label: 'UPI'},
      {value: 'बैंक हस्तांतरण', label: 'Bank Transfer'},
      {value: 'अन्य सहयोग', label: 'Other'},
    ],
    submitDonatePrefix: 'Generate Digital Pledge Receipt for',
    submitDonateSuffix: '',
    errMinAmount: 'Please enter a minimum contribution of ₹100.',
    errDonorName: 'Please enter the donor’s full name.',
    errPhone: 'Please enter a valid 10-digit mobile number.',
    errPan: 'Please enter a valid PAN format, e.g. ABCDE1234F.',
    volFormTitle: 'Volunteer Registration Form',
    volFormSub: 'Share your time and skills to support communities in need.',
    volNamePlaceholder: 'Your name',
    volCityLabel: 'City / Area',
    volCityPlaceholder: 'e.g. Prayagraj, Varanasi, Lucknow',
    volInterestLabel: 'Area of Interest',
    volInterests: [
      'Education & Teaching',
      'Medical Camp Coordination',
      'Annapurna Community Kitchen',
      'Women Skill Training Support',
      'Digital & Accounts Support',
    ],
    volAvailLabel: 'Availability',
    volAvails: [
      'Weekends (Sat–Sun)',
      'Weekly (2–4 hours)',
      'Special Camps & Drives',
      'Online / Remote Support',
    ],
    volSubmit: 'Register as Volunteer',
    errVolName: 'Please enter your full name.',
    errVolCity: 'Please enter your city or area.',
    volSuccess: (name, id) =>
      `Thank you, ${name}! Your volunteer registration (${id}) has been recorded successfully.`,
    upiCardTitle: 'Direct UPI Support (Scan & Pay)',
    upiCardDesc:
      'Use BHIM, Google Pay, PhonePe, Paytm, or any UPI app to contribute directly to the trust’s official account.',
    upiQrAlt: 'International Human Welfare Charitable Trust — Punjab National Bank UPI QR Code',
    merchantLabel: 'Merchant / Account Holder',
    bankLabel: 'Bank',
    bankName: 'Punjab National Bank (PNB)',
    upiIdLabel: 'Official UPI ID',
    verifiedNote:
      'The PNB UPI QR code and registration numbers (PAN, 12A, 80G, CSR-1 & ITR-7) above are verified from the trust’s official documents.',
    savedReceiptsTitle: 'Your Saved Pledge Receipts',
    savedVolsTitle: 'Your Volunteer Registrations',
    viewBtn: 'View',
    receiptTitle: 'International Human Welfare Charitable Trust',
    receiptRegPrefix: 'Reg',
    receiptRecorded: 'Contribution Pledge Receipt Recorded',
    receiptNo: 'Receipt Number',
    receiptDate: 'Date',
    receiptDonor: 'Donor Name',
    receiptCause: 'Program / Cause',
    receiptType: 'Contribution Type',
    receiptPan: 'PAN (for 80G)',
    receiptTotal: 'Pledged Amount',
    receiptNote:
      'Note: This is a preliminary digital pledge receipt. Once the transfer is confirmed via UPI or bank, the trust office issues an authorized signed 80G certificate.',
    receiptPrint: 'Print / Save Receipt',
    footerLinksTitle: 'Quick Links',
    footerDonateLink: 'Make a Donation',
    footerVolunteerLink: 'Become a Volunteer',
    footerDownloadLogo: 'Download Trust Round Logo',
    footerContactTitle: 'Contact & Office',
    footerCopyright: 'All rights reserved',
    footerRegLine: 'PAN: AACTI0541C · 80G: AACTI0541CF20231 · CSR: CSR00052333',
  },
};

export const BILINGUAL_PROGRAMS: BilingualProgram[] = [
  {
    id: 'vidya-jyoti',
    index: '01',
    categoryKey: 'education',
    category: {hi: 'शिक्षा', en: 'Education'},
    title: {hi: 'विद्या ज्योति शिक्षा अभियान', en: 'Vidya Jyoti Education Drive'},
    subtitle: {
      hi: 'निःशुल्क विद्यालय, पुस्तक वितरण एवं सामुदायिक पुस्तकालय',
      en: 'Free learning centers, book distribution & community library',
    },
    summary: {
      hi: 'आर्थिक रूप से कमजोर परिवारों के बच्चों के लिए निःशुल्क ट्यूशन, पाठ्य सामग्री, छात्रवृत्ति और डिजिटल साक्षरता केंद्रों का संचालन।',
      en: 'Free tutoring, study materials, scholarships, and foundational literacy centers for children from low-income families.',
    },
    fullDescription: {
      hi: 'इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट का मानना है कि प्रत्येक बच्चे को गुणवत्तापूर्ण शिक्षा का समान अधिकार मिलना चाहिए। विद्या ज्योति अभियान के अंतर्गत शहरी बस्तियों एवं ग्रामीण अंचलों में सामुदायिक अध्ययन केंद्र संचालित किए जाते हैं, जहां प्रशिक्षित शिक्षक बच्चों की बुनियादी शिक्षा और आत्मविश्वास को मजबूत करते हैं।',
      en: 'We believe every child deserves equal access to quality education. Under Vidya Jyoti, community learning centers run in rural and urban neighborhoods where trained teachers strengthen foundational learning and confidence.',
    },
    location: {
      hi: '6 अध्ययन केंद्र · ग्रामीण एवं अर्ध-शहरी क्षेत्र',
      en: '6 Learning Centers · Rural & semi-urban areas',
    },
    beneficiaries: {hi: '2,400+ विद्यार्थी प्रतिवर्ष', en: '2,400+ students annually'},
    schedule: {
      hi: 'सोमवार – शनिवार · प्रातः 8:00 से दोपहर 2:00',
      en: 'Mon – Sat · 8:00 AM to 2:00 PM',
    },
    image: '/src/assets/images/trust_hero_education_1798029786470.jpg',
    imageAlt: {
      hi: 'सामुदायिक शिक्षा केंद्र में शिक्षिका के मार्गदर्शन में किताबें पढ़ते बच्चे',
      en: 'Children reading books guided by their teacher at the community learning center',
    },
    objectives: {
      hi: [
        'कक्षा 1 से 10 तक निःशुल्क मार्गदर्शन एवं उपचारात्मक कक्षाएं',
        'प्रतिवर्ष बस्ते, वर्दी, कॉपी-किताबें और लेखन सामग्री का वितरण',
        'किशोरियों और उच्च शिक्षा के विद्यार्थियों के लिए वार्षिक छात्रवृत्ति',
        'खुले सामुदायिक पुस्तकालय में हिंदी एवं अंग्रेजी की 4,500 से अधिक पुस्तकें',
      ],
      en: [
        'Free coaching and remedial classes for Grades 1 to 10',
        'Annual distribution of school bags, uniforms, books, and stationery',
        'Merit scholarships for girls and higher education students',
        'Open community library with 4,500+ Hindi and English books',
      ],
    },
    suggestedAmount: 1100,
  },
  {
    id: 'arogya-seva',
    index: '02',
    categoryKey: 'health',
    category: {hi: 'स्वास्थ्य', en: 'Health'},
    title: {hi: 'आरोग्य सेवा चिकित्सा शिविर', en: 'Arogya Seva Medical Camps'},
    subtitle: {
      hi: 'साप्ताहिक जांच शिविर, नेत्र परीक्षण एवं निःशुल्क औषधि वितरण',
      en: 'Weekly checkup camps, eye screening & free medicine distribution',
    },
    summary: {
      hi: 'वरिष्ठ नागरिकों, महिलाओं और श्रमिक परिवारों तक सुलभ प्राथमिक चिकित्सा, रक्तचाप-मधुमेह जांच और आवश्यक दवाइयों की पहुंच।',
      en: 'Accessible primary checkups, BP/diabetes screening, and essential medicines for seniors, women, and working families.',
    },
    fullDescription: {
      hi: 'सही समय पर प्राथमिक चिकित्सा न मिल पाने के कारण अनेक परिवार गंभीर आर्थिक संकट में आ जाते हैं। ट्रस्ट द्वारा अनुभवी चिकित्सकों एवं स्वास्थ्य कर्मियों के सहयोग से नियमित स्वास्थ्य शिविर आयोजित किए जाते हैं, जिनमें परामर्श से लेकर प्राथमिक दवाइयों तक की संपूर्ण सेवा निःशुल्क दी जाती है।',
      en: 'Delayed primary care pushes many families into financial hardship. With doctors and health workers, the trust hosts regular camps offering free consultations, screenings, and basic medicines.',
    },
    location: {
      hi: 'मासिक 12+ चिकित्सा शिविर · ग्रामीण चौपाल व बस्तियां',
      en: '12+ monthly camps · Villages & neighborhoods',
    },
    beneficiaries: {hi: '6,200+ रोगी जांच प्रतिवर्ष', en: '6,200+ patient checkups annually'},
    schedule: {
      hi: 'प्रत्येक रविवार · प्रातः 9:00 से दोपहर 3:00',
      en: 'Every Sunday · 9:00 AM to 3:00 PM',
    },
    image: '/src/assets/images/trust_program_health_1798029788510.jpg',
    imageAlt: {
      hi: 'सामुदायिक चिकित्सा शिविर में वरिष्ठ नागरिक की जांच करते चिकित्सक',
      en: 'Doctor examining a senior citizen at a community medical camp',
    },
    objectives: {
      hi: [
        'नेत्र जांच शिविर और जरूरतमंद बुजुर्गों को निःशुल्क चश्मों का वितरण',
        'मातृ-शिशु पोषण परामर्श एवं मौसमी रोगों से बचाव के जागरूकता सत्र',
        'प्राथमिक जांच (ब्लड शुगर, बीपी, हीमोग्लोबिन) एवं निःशुल्क औषधियां',
        'गंभीर मामलों में सरकारी एवं धर्मार्थ अस्पतालों से समन्वय',
      ],
      en: [
        'Eye screening camps and free spectacles for elderly citizens',
        'Maternal-child nutrition counseling and seasonal health awareness',
        'Basic screening (sugar, BP, hemoglobin) with free essential medicines',
        'Referral support with government and charitable hospitals',
      ],
    },
    suggestedAmount: 2500,
  },
  {
    id: 'annapurna-rasoi',
    index: '03',
    categoryKey: 'food',
    category: {hi: 'अन्न सेवा', en: 'Food Service'},
    title: {hi: 'अन्नपूर्णा सामुदायिक रसोई', en: 'Annapurna Community Kitchen'},
    subtitle: {
      hi: 'दैनिक पौष्टिक भोजन सेवा एवं मासिक राशन सहायता',
      en: 'Daily nutritious meals & monthly dry ration kits',
    },
    summary: {
      hi: 'अस्पतालों के बाहर ठहरे परिजनों, निराश्रित बुजुर्गों और दैनिक श्रमिकों के लिए सम्मानपूर्वक ताजा एवं स्वच्छ सात्विक भोजन।',
      en: 'Freshly cooked hygienic meals served with dignity to hospital attendants, seniors, and daily-wage workers.',
    },
    fullDescription: {
      hi: 'कोई भी व्यक्ति भूखा न सोए — इसी मानवतावादी संकल्प के साथ अन्नपूर्णा सामुदायिक रसोई प्रतिदिन शुद्ध और पौष्टिक भोजन तैयार करती है। स्वयंसेवकों की देखरेख में स्वच्छता के पूर्ण मानकों का पालन करते हुए थालियां सम्मान के साथ परोसी जाती हैं।',
      en: 'With the resolve that no one sleeps hungry, Annapurna Community Kitchen prepares clean, wholesome vegetarian meals daily, served respectfully by dedicated volunteers.',
    },
    location: {
      hi: 'मुख्य रसोई केंद्र एवं 2 मोबाइल वितरण बिंदु',
      en: 'Central kitchen & 2 mobile distribution points',
    },
    beneficiaries: {hi: '350+ थालियां प्रतिदिन', en: '350+ meals served daily'},
    schedule: {
      hi: 'प्रतिदिन · दोपहर 12:00 से 2:30 बजे तक',
      en: 'Daily · 12:00 PM to 2:30 PM',
    },
    image: '/src/assets/images/trust_program_food_1798029789529.jpg',
    imageAlt: {
      hi: 'अन्नपूर्णा सामुदायिक रसोई में सम्मानपूर्वक ताजा भोजन परोसते स्वयंसेवक',
      en: 'Volunteers serving fresh warm meals at the community kitchen',
    },
    objectives: {
      hi: [
        'प्रतिदिन ताजा दाल, चावल, रोटी और मौसमी सब्जी की पौष्टिक थाली',
        'असहाय बुजुर्ग परिवारों को प्रतिमाह सूखे राशन की किट',
        'विशेष पर्वों एवं जन्मदिवस पर अन्नदान प्रायोजन की सुविधा',
        'स्थानीय किसानों और स्वच्छ रसोई सामग्री का प्राथमिकता से उपयोग',
      ],
      en: [
        'Daily fresh meal plate with dal, rice, roti, and seasonal vegetables',
        'Monthly dry ration kits for vulnerable elderly households',
        'Sponsor meals on festivals, birthdays, or family memorials',
        'Priority sourcing of clean, local grains and produce',
      ],
    },
    suggestedAmount: 2100,
  },
  {
    id: 'swavalamban-kendra',
    index: '04',
    categoryKey: 'women',
    category: {hi: 'महिला स्वावलंबन', en: 'Women Empowerment'},
    title: {hi: 'स्वावलंबन कौशल प्रशिक्षण केंद्र', en: 'Swavalamban Skill Center'},
    subtitle: {
      hi: 'महिलाओं के लिए सिलाई, हस्तशिल्प एवं स्वरोजगार प्रशिक्षण',
      en: 'Tailoring, handicrafts & self-employment training for women',
    },
    summary: {
      hi: 'गृहिणियों और युवतियों को सिलाई, कढ़ाई, बुनाई और बुनियादी लेखा-जोखा का प्रशिक्षण देकर आर्थिक आत्मनिर्भरता की राह।',
      en: 'Vocational training in tailoring, embroidery, and basic bookkeeping to build financial independence for women.',
    },
    fullDescription: {
      hi: 'जब एक महिला स्वावलंबी बनती है तो पूरा परिवार सशक्त होता है। स्वावलंबन केंद्र में 3 और 6 माह के व्यावसायिक प्रशिक्षण पाठ्यक्रम चलाए जाते हैं। प्रशिक्षण पूर्ण करने वाली महिलाओं को प्रमाण पत्र और स्वरोजगार शुरू करने हेतु मार्गदर्शन व समूह सहायता प्रदान की जाती है।',
      en: 'When a woman becomes self-reliant, the entire family grows stronger. Swavalamban offers 3- and 6-month vocational courses with certification and guidance to launch small enterprises.',
    },
    location: {
      hi: '4 प्रशिक्षण केंद्र · 180+ प्रशिक्षु प्रति बैच',
      en: '4 Training Centers · 180+ trainees per batch',
    },
    beneficiaries: {hi: '720+ महिलाएं प्रशिक्षित (वर्ष 2022–2026)', en: '720+ women trained (2022–2026)'},
    schedule: {
      hi: 'सोमवार – शुक्रवार · दोपहर 2:00 से सायं 5:30',
      en: 'Mon – Fri · 2:00 PM to 5:30 PM',
    },
    image: '/src/assets/images/trust_program_women_1798029789574.jpg',
    imageAlt: {
      hi: 'महिला स्वावलंबन केंद्र में सिलाई का प्रशिक्षण लेती हुई महिलाएं',
      en: 'Women learning sewing and tailoring craft at the empowerment workshop',
    },
    objectives: {
      hi: [
        'सिलाई मशीन संचालन, परिधान डिज़ाइनिंग एवं हस्तशिल्प कार्यशालाएं',
        'बैंकिंग, बचत और लघु उद्योग संचालन की व्यवहारिक जानकारी',
        'सफल प्रशिक्षणार्थियों को सिलाई मशीन क्रय हेतु सहयोग राशि',
        'उत्पादित वस्त्रों की स्थानीय प्रदर्शनियों में बिक्री सहायता',
      ],
      en: [
        'Hands-on sewing machine operation, garment design & handicrafts',
        'Practical lessons in banking, savings & micro-enterprise management',
        'Assistance toward sewing machines for graduating trainees',
        'Support showcasing finished goods at local community exhibitions',
      ],
    },
    suggestedAmount: 5100,
  },
];

export const BILINGUAL_REPORTS: BilingualReport[] = [
  {
    id: 'itr-ay-2025-26',
    year: 'AY 2025–26',
    title: {
      hi: 'आयकर रिटर्न (ITR-7) अभिलेख · AY 2025–26',
      en: 'Income Tax Return (ITR-7) Record · AY 2025–26',
    },
    status: {hi: 'ITR-7 दाखिल', en: 'ITR-7 Filed'},
    taxDue: {hi: '₹0 कर देय (शून्य)', en: '₹0 Tax Payable'},
    filedDate: {hi: '30 सितंबर 2025', en: '30 Sep 2025'},
    auditorNote: {
      hi: 'पावती संख्या: 893501500300925 · ई-फाइलिंग द्वारा सत्यापित (PAN: AACTI0541C)।',
      en: 'Ack. No: 893501500300925 · Verified via e-Filing (PAN: AACTI0541C).',
    },
    highlights: {
      hi: [
        'आयकर विभाग के पोर्टल पर Form ITR-7 सफलतापूर्वक दाखिल',
        'दाखिल तिथि: 30 सितंबर 2025 · निर्धारण वर्ष (AY): 2025–26',
        'पंजीकृत पता: 165/8, आजाद नगर, साउथ मलाका, प्रयागराज — 211003',
        'कर देयता: ₹0 (नियमों के अंतर्गत पूर्ण अनुपालन)',
      ],
      en: [
        'Form ITR-7 successfully filed on the Income Tax portal',
        'Date of filing: 30 September 2025 · Assessment Year: 2025–26',
        'Registered address: 165/8, Azad Nagar, South Malaka, Prayagraj — 211003',
        'Net tax payable: ₹0 (full statutory compliance)',
      ],
    },
  },
  {
    id: 'itr-ay-2023-24',
    year: 'AY 2023–24',
    title: {
      hi: 'आयकर रिटर्न (ITR-7) अभिलेख · AY 2023–24',
      en: 'Income Tax Return (ITR-7) Record · AY 2023–24',
    },
    status: {hi: 'ITR-7 दाखिल', en: 'ITR-7 Filed'},
    taxDue: {hi: '₹0 कर देय (शून्य)', en: '₹0 Tax Payable'},
    filedDate: {hi: '11 सितंबर 2023', en: '11 Sep 2023'},
    auditorNote: {
      hi: 'पावती संख्या: 245578100110923 · ई-फाइलिंग द्वारा सत्यापित (PAN: AACTI0541C)।',
      en: 'Ack. No: 245578100110923 · Verified via e-Filing (PAN: AACTI0541C).',
    },
    highlights: {
      hi: [
        'आयकर विभाग के पोर्टल पर Form ITR-7 सफलतापूर्वक दाखिल',
        'दाखिल तिथि: 11 सितंबर 2023 · निर्धारण वर्ष (AY): 2023–24',
        'पंजीकृत पता: 165/8, आजाद नगर, साउथ मलाका, प्रयागराज — 211003',
        'कर देयता: ₹0 (नियमों के अंतर्गत पूर्ण अनुपालन)',
      ],
      en: [
        'Form ITR-7 successfully filed on the Income Tax portal',
        'Date of filing: 11 September 2023 · Assessment Year: 2023–24',
        'Registered address: 165/8, Azad Nagar, South Malaka, Prayagraj — 211003',
        'Net tax payable: ₹0 (full statutory compliance)',
      ],
    },
  },
];

export const BILINGUAL_TRUSTEES: BilingualTrustee[] = [
  {
    name: {hi: 'आनंद देव जी महाराज', en: 'Anand Dev Ji Maharaj'},
    role: {
      hi: 'अध्यक्ष · इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट',
      en: 'President · International Human Welfare Charitable Trust',
    },
    bio: {
      hi: 'मानव कल्याण, सेवा, शिक्षा, स्वास्थ्य एवं समाज उत्थान के कार्यों को समर्पित — प्रयागराज स्थित ट्रस्ट के समस्त जनकल्याण प्रकल्पों का मार्गदर्शन एवं नेतृत्व।',
      en: 'Dedicated to human welfare, education, healthcare, and social upliftment — guiding all public welfare initiatives of the trust in Prayagraj.',
    },
    photo: TRUST_CORE.presidentPhoto,
  },
  {
    name: {hi: 'अरविंद प्रताप सिंह', en: 'Arvind Pratap Singh'},
    role: {
      hi: 'सचिव · इंटरनेशनल हुमन वेलफेयर चैरिटेबल ट्रस्ट',
      en: 'Secretary · International Human Welfare Charitable Trust',
    },
    bio: {
      hi: 'ट्रस्ट के प्रशासनिक समन्वय, जनकल्याण अभियानों के क्रियान्वयन एवं सहयोगियों व स्वयंसेवकों से संवाद का दायित्व।',
      en: 'Leading administrative coordination, welfare program execution, and communication with donors and volunteers.',
    },
  },
  {
    name: {hi: 'गुरबचन सिंह', en: 'Gurbachan Singh'},
    role: {hi: 'न्यास सदस्य (ट्रस्टी)', en: 'Trustee'},
    bio: {
      hi: 'सामुदायिक समन्वय, सेवा शिविरों एवं प्रयागराज क्षेत्र के जनकल्याण कार्यक्रमों के संचालन में सक्रिय सहयोग।',
      en: 'Active in community coordination, service camps, and public welfare drives across Prayagraj.',
    },
  },
  {
    name: {hi: 'असद महमूद', en: 'Asad Mahmood'},
    role: {hi: 'न्यास सदस्य (ट्रस्टी)', en: 'Trustee'},
    bio: {
      hi: 'सर्वधर्म समभाव और मानव सेवा के सिद्धांतों के साथ ट्रस्ट की सामाजिक गतिविधियों में सहभागी।',
      en: 'Advancing interfaith harmony and humanitarian outreach across the trust’s community programs.',
    },
  },
  {
    name: {hi: 'श्रीमती नीला गुप्ता', en: 'Smt. Neela Gupta'},
    role: {hi: 'न्यास सदस्य (ट्रस्टी)', en: 'Trustee'},
    bio: {
      hi: 'महिला कल्याण, शिक्षा जागरूकता एवं परिवार सहायता प्रकल्पों के मार्गदर्शन में सक्रिय भूमिका।',
      en: 'Guiding women’s welfare, education awareness, and family support initiatives.',
    },
  },
];

export const PRESET_AMOUNTS = [501, 1100, 2100, 5100, 11000];
