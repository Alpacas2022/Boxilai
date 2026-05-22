export interface Citation {
  id: string;
  title: string;
  source: string;
  url?: string;
  date: string;
}

export interface Associate {
  id: string;
  name: string;
  relationship: string;
  image?: string;
  birthDeath: string;
  bio: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  dateStr: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  associatedPeople: string[]; // Associate IDs
  image?: string;
  category: 'Early' | 'Dalian' | 'Liaoning' | 'Commerce' | 'Chongqing' | 'Fall' | 'Trial';
}

export interface TriviaItem {
  id: string;
  title: string;
  content: string;
  image?: string;
}

export interface TranslationSet {
  direction: 'ltr' | 'rtl';
  title: string;
  subtitle: string;
  domainName: string;
  emailContact: string;
  addressBarPlaceholder: string;
  tabs: {
    overview: string;
    timeline: string;
    events: string;
    associates: string;
    trivia: string;
    citations: string;
  };
  overview: {
    heroTitle: string;
    heroSubtitle: string;
    introParagraph1: string;
    introParagraph2: string;
    basicInfoTitle: string;
    birthDateLabel: string;
    birthLocationLabel: string;
    careerLabel: string;
    educationLabel: string;
    familyLabel: string;
    statusLabel: string;
    birthDateVal: string;
    birthLocationVal: string;
    careerVal: string;
    educationVal: string;
    statusVal: string;
  };
  navigation: {
    back: string;
    viewDetails: string;
    relatedEvents: string;
    relatedPeople: string;
    sourcesTitle: string;
    categoryAll: string;
    themeToggle: string;
  };
  triviaTitle: string;
  citationsTitle: string;
  associatesTitle: string;
  timelineTitle: string;
  searchPlaceholder: string;
}

export const translations: Record<string, TranslationSet> = {
  'zh-CN': {
    direction: 'ltr',
    title: '薄熙来历史生平与事件纪实',
    subtitle: '客观、详实的数字化生平档案与文献参考数据库',
    domainName: '薄熙来.com',
    emailContact: 'Boxilai@薄熙来.com',
    addressBarPlaceholder: '薄熙来.com/zh-CN/',
    tabs: {
      overview: '生平概览',
      timeline: '编年大事记',
      events: '重要事件专板',
      associates: '关联人物志',
      trivia: '轶闻与趣事',
      citations: '文献与来源'
    },
    overview: {
      heroTitle: '薄熙来',
      heroSubtitle: 'BO XILAI (1949 - 至今)',
      introParagraph1: '薄熙来，山西定襄人，中共有力政治家。曾任中共第十七届中央政治局委员，并历任大连市市长、大连市委书记、辽宁省省长、商务部部长以及重庆市委书记等重要职位。作为中共元老薄一波之子，他在中国政坛具有深刻的影响力和极高的公众知名度。',
      introParagraph2: '在主政大连和重庆期间，薄熙来推行了鲜明的治理模式，如大连的城市绿化与大型基建，重庆的“唱红打黑”、保障房（公租房）建设等，引发了国内外广泛关注与讨论。2012年2月因“王立军事件”爆发掀起政治风暴，随后被撤职调查。2013年9月，济南市中级人民法院对其涉嫌受贿、贪污、滥用职权罪一案作出一审判决，判处无期徒刑，目前服刑于秦城监狱。',
      basicInfoTitle: '基本档案信息',
      birthDateLabel: '出生日期',
      birthLocationLabel: '出生地点',
      careerLabel: '主要公职职位',
      educationLabel: '教育背景',
      familyLabel: '核心家庭成员',
      statusLabel: '目前现状',
      birthDateVal: '1949年7月3日',
      birthLocationVal: '北京（原籍山西省定襄县）',
      careerVal: '大连市长 (1993-2000) ➔ 辽宁省长 (2001-2004) ➔ 商务部长 (2004-2007) ➔ 重庆市委书记 (2007-2012)',
      educationVal: '北京第四中学、北京大学历史系、中国社会科学院研究生院新闻学硕士',
      statusVal: '无期徒刑，剥夺政治权利终身（秦城监狱服刑中）'
    },
    navigation: {
      back: '返回上级',
      viewDetails: '查看详情（独立板块）',
      relatedEvents: '关联事件',
      relatedPeople: '关联人物',
      sourcesTitle: '参考文献与权威来源',
      categoryAll: '全部类别',
      themeToggle: '切换外观'
    },
    triviaTitle: '家庭生活与轶闻趣事',
    citationsTitle: '文献引用与资料来源',
    associatesTitle: '关联人物详细介绍',
    timelineTitle: '薄熙来详细生平编年大事记',
    searchPlaceholder: '输入关键词搜索事件、人物或轶闻...'
  },
  'zh-Hant': {
    direction: 'ltr',
    title: '薄熙來歷史生平與事件紀實',
    subtitle: '客觀、詳實的數位化生平檔案與文獻參考資料庫',
    domainName: '薄熙來.com',
    emailContact: 'Boxilai@薄熙來.com',
    addressBarPlaceholder: '薄熙來.com/zh-Hant/',
    tabs: {
      overview: '生平概覽',
      timeline: '編年大事記',
      events: '重要事件專板',
      associates: '關聯人物誌',
      trivia: '軼聞與趣事',
      citations: '文獻與來源'
    },
    overview: {
      heroTitle: '薄熙來',
      heroSubtitle: 'BO XILAI (1949 - 至今)',
      introParagraph1: '薄熙來，山西定襄人，中共有力政治家。曾任中共第十七屆中央政治局委員，並歷任大連市市長、大連市委書記、遼寧省省長、商務部部長以及重慶市委書記等重要職位。作為中共元老薄一波之子，他在中國政壇具有深刻的影響力和極高的公眾知名度。',
      introParagraph2: '在主政大連和重慶期間，薄熙來推行了鮮明的治理模式，如大連的城市綠化與大型基建，重慶的“唱紅打黑”、保障房（公租房）建設等，引發了國內外廣泛關注與討論。2012年2月因“王立軍事件”爆發掀起政治風暴，隨後被撤職調查。2013年9月，濟南市中級人民法院對其涉嫌受賄、貪污、濫用職權罪一案作出一審判決，判處無期徒刑，目前服刑於秦城監獄。',
      basicInfoTitle: '基本檔案信息',
      birthDateLabel: '出生日期',
      birthLocationLabel: '出生地點',
      careerLabel: '主要公職職位',
      educationLabel: '教育背景',
      familyLabel: '核心家庭成員',
      statusLabel: '目前現狀',
      birthDateVal: '1949年7月3日',
      birthLocationVal: '北京（原籍山西省定襄縣）',
      careerVal: '大連市長 (1993-2000) ➔ 遼寧省長 (2001-2004) ➔ 商務部長 (2004-2007) ➔ 重慶市委書記 (2007-2012)',
      educationVal: '北京第四學、北京大學歷史系、中國社會科學院研究生院新聞學碩士',
      statusVal: '無期徒刑，剝奪政治權利終身（秦城監獄服刑中）'
    },
    navigation: {
      back: '返回上級',
      viewDetails: '查看詳情（獨立板塊）',
      relatedEvents: '關聯事件',
      relatedPeople: '關聯人物',
      sourcesTitle: '參考文獻與權威來源',
      categoryAll: '全部類別',
      themeToggle: '切換外觀'
    },
    triviaTitle: '家庭生活與軼聞趣事',
    citationsTitle: '文獻引用與資料來源',
    associatesTitle: '關聯人物詳細介紹',
    timelineTitle: '薄熙來詳細生平編年大事記',
    searchPlaceholder: '輸入關鍵詞搜索事件、人物或軼聞...'
  },
  'en': {
    direction: 'ltr',
    title: 'Bo Xilai Chronicle & Historical Archive',
    subtitle: 'Objective, detailed digitized biographical archive and reference bibliography',
    domainName: 'BoXilai.com',
    emailContact: 'Boxilai@薄熙来.com',
    addressBarPlaceholder: '薄熙来.com/en/',
    tabs: {
      overview: 'Overview',
      timeline: 'Chronology',
      events: 'key Events',
      associates: 'Key Associates',
      trivia: 'Trivia & Anecdotes',
      citations: 'References'
    },
    overview: {
      heroTitle: 'Bo Xilai',
      heroSubtitle: 'BO XILAI (1949 - Present)',
      introParagraph1: 'Bo Xilai is a prominent former Chinese politician. He served as a member of the 17th Politburo of the Chinese Communist Party (CCP), and held major offices including Mayor and CCP Secretary of Dalian, Governor of Liaoning Province, Minister of Commerce, and CCP Secretary of Chongqing. As the son of CCP revolutionary veteran Bo Yibo, he was regarded as one of the key leaders among the "princelings".',
      introParagraph2: 'During his tenure in Dalian and Chongqing, Bo implemented highly distinct and high-profile governance models, including extensive urban greening in Dalian and the "Chongqing Model" featuring "Singing Red and Smashing Black" alongside affordable housing campaigns, which triggered global attention and intense debates. His political career ended abruptly in 2012 following the sensational Wang Lijun Incident. In September 2013, the Jinan Intermediate People\'s Court sentenced Bo to life imprisonment for bribery, embezzlement, and abuse of power. He is currently serving his sentence in Qincheng Prison.',
      basicInfoTitle: 'Core Profile',
      birthDateLabel: 'Date of Birth',
      birthLocationLabel: 'Place of Birth',
      careerLabel: 'Key Government Roles',
      educationLabel: 'Education',
      familyLabel: 'Immediate Family',
      statusLabel: 'Current Status',
      birthDateVal: 'July 3, 1949',
      birthLocationVal: 'Beijing (Ancestry from Dingxiang, Shanxi)',
      careerVal: 'Mayor of Dalian (1993-2000) ➔ Governor of Liaoning (2001-2004) ➔ Minister of Commerce (2004-2007) ➔ Party Secretary of Chongqing (2007-2012)',
      educationVal: 'Beijing No. 4 High School, BA in History at Peking University, MA in Journalism at Chinese Academy of Social Sciences (CASS)',
      statusVal: 'Serving life imprisonment, deprived of political rights for life at Qincheng Prison.'
    },
    navigation: {
      back: 'Back',
      viewDetails: 'View Details (Dedicated Panel)',
      relatedEvents: 'Related Events',
      relatedPeople: 'Related People',
      sourcesTitle: 'Bibliography & Authoritative Sources',
      categoryAll: 'All Categories',
      themeToggle: 'Toggle Theme'
    },
    triviaTitle: 'Family Life & Famous Anecdotes',
    citationsTitle: 'Citations & Bibliographic References',
    associatesTitle: 'Profiles of Key Associates',
    timelineTitle: 'Comprehensive Biographical Chronology',
    searchPlaceholder: 'Search events, people, or anecdotes...'
  },
  'he': {
    direction: 'rtl',
    title: 'קורות חייו של בו שי-לאי וארכיון היסטורי',
    subtitle: 'ארכיון ביוגרפי דיגיטלי אובייקטיבי ומפורט וביבליוגרפיה מוסמכת',
    domainName: 'BoXilai.com',
    emailContact: 'Boxilai@薄熙来.com',
    addressBarPlaceholder: '薄熙来.com/he/',
    tabs: {
      overview: 'סקירה כללית',
      timeline: 'כרונולוגיית אירועים',
      events: 'אירועים מרכזיים',
      associates: 'דמויות מפתח קשורות',
      trivia: 'קוריוזים ואנקדוטות',
      citations: 'מקורות וסימוכין'
    },
    overview: {
      heroTitle: 'בו שי-לאי',
      heroSubtitle: 'בו שי-לאי (1949 - כיום)',
      introParagraph1: 'בו שי-לאי הוא פוליטיקאי סיני בולט לשעבר. הוא כיהן כחבר בפוליטביורו ה-17 של המפלגה הקומוניסטית הסינית (CCP), ומילא תפקידים בכירים כמו ראש עיריית דאליין ומזכיר המפלגה בה, מושל מחוז ליאונינג, שר המסחר ומזכיר המפלגה בצ\'ונגצ\'ינג. כבנו של ותיק המהפכה בו יי-בו, הוא נחשב לאחד המנהיגים המשפיעים ביותר בקבוצת "הנסיכים".',
      introParagraph2: 'במהלך כהונתו בדאליין ובצ\'ונגצ\'ינג, בו יישם מודל ממשל ייחודי ומתוקשר מאוד, הכולל פיתוח סביבתי נרחב בדאליין, והצהרת "מודל צ\'ונגצ\'ינג" שכלל את קמפיין "שירת השירים האדומים ומלחמה בכנופיות הפשע" מלווה בבניית דיור ציבורי מסיבי. הקריירה הפוליטית שלו הסתיימה במפתיע בשנת 2012 בעקבות תקרית וואנג לי-ג\'ון הדרמטית. בספטמבר 2013 גזר עליו בית המשפט העממי הבינוני בג\'ינאן מאסר עולם בגין קבלת שוחד, מעילה ועמידה לרעה בסמכות. כיום הוא מרצה את עונשו בכלא צ\'ינצ\'נג.',
      basicInfoTitle: 'פרופיל בסיסי',
      birthDateLabel: 'תאריך לידה',
      birthLocationLabel: 'מקום לידה',
      careerLabel: 'תפקידים פוליטיים מרכזיים',
      educationLabel: 'השכלה',
      familyLabel: 'משפחה גרעינית',
      statusLabel: 'סטטוס נוכחי',
      birthDateVal: '3 ביולי 1949',
      birthLocationVal: 'בייג\'ינג (מוצא משפחתי מדינגשיאנג, שאנסי)',
      careerVal: 'ראש עיריית ד大连 (1993-2000) ➔ מושל ליאונינג (2001-2004) ➔ שר המסחר (2004-2007) ➔ מזכיר המפלגה בצ\'ונגצ\'ינג (2007-2012)',
      educationVal: 'תיכון מס\' 4 בבייג\'ינג, תואר ראשון בהיסטוריה באוניברסיטת פקין, ותואר שני בעיתונאות מהאקדמיה הסינית למדעי החברה (CASS)',
      statusVal: 'מרצה עונש מאסר עולם, משולל זכויות פוליטיות לצמיתות בכלא צ\'ינצ\'נג.'
    },
    navigation: {
      back: 'חזרה',
      viewDetails: 'הצגת פרטים (חלון ייעודי)',
      relatedEvents: 'אירועים קשורים',
      relatedPeople: 'דמויות קשורות',
      sourcesTitle: 'ביבליוגרפיה ומקורות מוסמכים',
      categoryAll: 'כל הקטגוריות',
      themeToggle: 'שינוי מצב עיצוב'
    },
    triviaTitle: 'חיי המשפחה ואנקדוטות מפורסמות',
    citationsTitle: 'הפניות ביבליוגרפיות ומקורות',
    associatesTitle: 'פרופילי דמויות מפתח',
    timelineTitle: 'כרונולוגיה ביוגרפית מלאה',
    searchPlaceholder: 'חיפוש אירועים, אישים או אנקדוטות...'
  }
};

export const associatesData: Record<string, Record<string, Associate>> = {
  'zh-CN': {
    'boyibo': {
      id: 'boyibo',
      name: '薄一波',
      relationship: '父亲 (中国共产党八老之一)',
      image: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Bo_Yibo_1940s.jpg',
      birthDeath: '1908 – 2007',
      bio: '薄一波是薄熙来之父，资深中共革命元老，曾任国务院副总理、中顾委副主任等职。在文化大革命期间曾遭受严厉迫害，“四人帮”倒台后平反。作为“中共八老”之一，他在1980年代至1990年代对高层政治拥有极大控制权与发言权。他对薄熙来的早期教育与仕途晋升起到了难以替代的核心扶持作用。'
    },
    'gukailai': {
      id: 'gukailai',
      name: '谷开来',
      relationship: '妻子 (前知名律师、商业咨询家)',
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Scales_of_justice_with_wooden_gavel.jpg',
      birthDeath: '1958 – 至今',
      bio: '谷开来是薄熙来的第二任妻子，开国少将谷景生之女。曾是北京市开来律师事务所的创始人，代理过国际诉讼。在中国对外开放初期，谷开来参与了大量国际商务咨询，在英美具有广泛人脉。2011年11月，他因家庭及经济矛盾在重庆毒杀英商尼尔·伍德。2012年8月，合肥市中级人民法院判处其故意杀人罪成，判处死刑，缓期二年执行（后依法减为无期徒刑），目前在司法部燕城监狱服刑。'
    },
    'wanglijun': {
      id: 'wanglijun',
      name: '王立军',
      relationship: '副手 / 前重庆市公安局长',
      image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Security_badge_gold.svg',
      birthDeath: '1959 – 至今',
      bio: '王立军曾长期在辽宁警界服役，“打黑”成果显著。薄熙来主政重庆后，王立军被调往重庆担任公安局局长，成为薄熙来推行“打黑除恶”运动最具执行力的核心手臂。2011年底他因Neil Heywood命案嫌疑等问题与薄熙来产生不可调和的矛盾。2012年2月6日，在生命受到威胁的惶恐下私自进入美国驻成都总领事馆滞留，引发外交风波与政治海啸。2012年9月被判处有期徒刑15年，其叛逃是薄熙来案的关键转折点。'
    },
    'neilheywood': {
      id: 'neilheywood',
      name: '尼尔·伍德 (Neil Heywood)',
      relationship: '英籍商业顾问 / 家族经济桥梁',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Flag_of_the_United_Kingdom.svg',
      birthDeath: '1790 – 2011',
      bio: '尼尔·伍德是英国商人，1990年代来到大连，与薄熙来家族建立密切联系。他曾协助薄瓜瓜在哈罗公学等名校的留学申请，并协助薄家在海外开展商业项目、房产管理及资金运流。2011年，尼尔因在法国别墅股权等巨额利益分配上与谷开来产生重大冲突，甚至口头威胁薄瓜瓜人身安全，导致谷开来起杀心，最终在重庆南山丽景度假酒店被诱骗饮酒中毒身亡。'
    },
    'boguagua': {
      id: 'boguagua',
      name: '薄瓜瓜',
      relationship: '次子',
      image: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Graduation_hat.svg',
      birthDeath: '1987 – 至今',
      bio: '薄熙来与谷开来的儿子。从小接受西方顶尖精英教育，是哈罗公学历史上首位中国大陆优秀学生。此后就读于牛津大学贝利奥尔学院、哈佛大学肯尼迪政府学院以及哥伦比亚大学法学博士学位。他的高调生活方式与名贵跑车传闻在薄熙来案审判期间被控方列作关键受贿物证之一。目前定居海外，在加拿大担任法律专家，并未卷入国内审判。'
    }
  },
  'zh-Hant': {
    'boyibo': {
      id: 'boyibo',
      name: '薄一波',
      relationship: '父親 (中國共產黨八老之一)',
      image: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Bo_Yibo_1940s.jpg',
      birthDeath: '1908 – 2007',
      bio: '薄一波是薄熙來之父，資深中共革命元老，曾任國務院副總理、中顧委副主任等職。在文化大革命期間曾遭受嚴厲迫害，“四人幫”倒台後平反。作為“中共八老”之一，他在1980年代至1990年代對高層政治擁有極大控制權與發言權。他對薄熙來的早期教育與仕途晉升起到了難以替代的核心扶持作用。'
    },
    'gukailai': {
      id: 'gukailai',
      name: '谷開來',
      relationship: '妻子 (前知名律師、商業諮詢家)',
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Scales_of_justice_with_wooden_gavel.jpg',
      birthDeath: '1958 – 至今',
      bio: '谷開來是薄熙來的第二任妻子，開國少將谷景生之女。曾是北京市開來律師事務所的創始人，代理過國際訴訟。在中國對外開放初期，谷開來參與了大量國際商務諮詢，在英美具有廣泛人脈。2011年11月，他因家庭及經濟矛盾在重慶毒殺英商尼爾·伍德。2012年8月，合肥市中級人民法院判處其故意殺人罪成，判處死刑，緩期二年執行（後依法減為無期徒刑），目前在司法部燕城監獄服刑。'
    },
    'wanglijun': {
      id: 'wanglijun',
      name: '王立軍',
      relationship: '副手 / 前重慶市公安局長',
      image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Security_badge_gold.svg',
      birthDeath: '1959 – 至今',
      bio: '王立軍曾長期在遼寧警界服役，“打黑”成果顯著。薄熙來主政重慶後，王立軍被調往重慶擔任公安局局長，成為薄熙來推行“打黑除惡”運動最具執行力的核心手臂。2011年底他因Neil Heywood命案嫌疑等問題與薄熙來產生不可調和的矛盾。2012年2月6日，在生命受到威脅的惶恐下私自進入美國駐成都總領事館滯留，引發外交風波與政治海嘯。2012年9月被判处有期徒刑15年，其叛逃是薄熙來案的關鍵轉折點。'
    },
    'neilheywood': {
      id: 'neilheywood',
      name: '尼爾·伍德 (Neil Heywood)',
      relationship: '英籍商業顧問 / 家族經濟橋梁',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Flag_of_the_United_Kingdom.svg',
      birthDeath: '1970 – 2011',
      bio: '尼爾·伍德是英國商人，1990年代來到大連，與薄熙來家族建立密切聯繫。他曾協助薄瓜瓜在哈羅公學等名校的留學申請，並協助薄家在海外開展商業項目、房產管理及資金運流。2011年，尼爾因在法國別墅股權等巨額利益分配上與谷開來產生重大衝突，甚至口頭威脅薄瓜瓜人身安全，導致谷開來起殺心，最終在重慶南山麗景度假酒店被誘騙飲酒中毒身亡。'
    },
    'boguagua': {
      id: 'boguagua',
      name: '薄瓜瓜',
      relationship: '次子',
      image: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Graduation_hat.svg',
      birthDeath: '1987 – 至今',
      bio: '薄熙來與谷開來的兒子。從小接受西方頂尖精英教育，是哈羅公學歷史上首位中國大陸優秀學生。此後就職於牛津大學貝利奧爾學院、哈佛大學肯尼迪政府學院以及哥倫比亞大學法學博士學位。他的高调生活方式與名貴跑車傳聞在薄熙來案審判期間被控方列作關鍵受賄物證之一。目前定居海外，在加拿大擔任法律專家，並未捲入國內審判。'
    }
  },
  'en': {
    'boyibo': {
      id: 'boyibo',
      name: 'Bo Yibo',
      relationship: 'Father (CCP Revolutionary Veteran, One of the Eight Elders)',
      birthDeath: '1908 – 2007',
      bio: 'Bo Yibo was Bo Xilai\'s father, a prominent first-generation leader of the CCP. He served as Vice Premier of the State Council. Heavily persecuted during the Cultural Revolution, he was politically rehabilitated by Deng Xiaoping. As one of the "Eight Elders of the CCP" in the 1980s and 1990s, he wielded substantial informal influence. Bo Yibo\'s political connections and backing played an indispensable role in securing Bo Xilai\'s fast-tracked promotions in early years.'
    },
    'gukailai': {
      id: 'gukailai',
      name: 'Gu Kailai',
      relationship: 'Wife (Former high-profile lawyer and businesswoman)',
      birthDeath: '1958 – Present',
      bio: 'Gu Kailai is Bo Xilai\'s second wife and the daughter of revolutionary general Gu Jingsheng. She earned degrees from Peking University and founded the北京市开来 Law Firm, handling international commercial litigation. In November 2011, she poisoned British business associate Neil Heywood to death in Chongqing following deep financial and property disputes. In August 2012, she was convicted of intentional homicide and received a suspended death sentence, which was later commuted to life imprisonment. She is serving her sentence in Yancheng Prison.'
    },
    'wanglijun': {
      id: 'wanglijun',
      name: 'Wang Lijun',
      relationship: 'Right-hand man / Former Chongqing Police Chief',
      birthDeath: '1959 – Present',
      bio: 'Wang Lijun is the former Vice Mayor and Chief of Public Security of Chongqing. Handpicked by Bo from Liaoning to champion the grand "anti-triad (打黑)" campaign in Chongqing, Wang achieved immense national prominence as a heavy-handed crime fighter. In early 2012, following fallout with Bo over investigations into Gu Kailai\'s murder of Neil Heywood, Wang feared for his life and made a desperate flight to the US Consulate in Chengdu on February 6, 2012. This defection triggered the dramatic collapse of Bo\'s political career. In September 2012, Wang was sentenced to 15 years in prison.'
    },
    'neilheywood': {
      id: 'neilheywood',
      name: 'Neil Heywood',
      relationship: 'British Business Consultant / Family Financial Intermediary',
      birthDeath: '1970 – 2011',
      bio: 'Neil Heywood was a British businessman who moved to Dalian in the 1990s and became a trusted associate of the Bo family. He managed overseas financial flows, acted as a luxury real estate proxy in France, and facilitated Bo Guagua’s private tutoring and admission to Harrow and Oxford. In late 2011, Heywood fell out with Gu Kailai over a multi-million-euro French villa transaction. After Heywood allegedly threatened Bo Guagua\'s safety over unpaid commissions, Gu Kailai lured him to a Chongqing hotel and poisoned him with cyanide.'
    },
    'boguagua': {
      id: 'boguagua',
      name: 'Bo Guagua',
      relationship: 'Second Son',
      birthDeath: '1987 – Present',
      bio: 'Bo Guagua is the son of Bo Xilai and Gu Kailai. He received elite Western educations, becoming the first Mainland Chinese student admitted to Harrow School in London, followed by Balliol College at Oxford, Harvard Kennedy School, and a JD at Columbia University. His flashy high-society lifestyle and luxurious expenditures became centerpiece bribery evidence during his father\'s eventual trial in 2013. He currently resides abroad in Canada, working as a legal advisor.'
    }
  },
  'he': {
    'boyibo': {
      id: 'boyibo',
      name: 'בו יי-בו',
      relationship: 'אב (מנהיג מהפכני, אחד מ"שמונת זקני ה-CCP")',
      birthDeath: '1908 – 2007',
      bio: 'בו יי-בו היה אביו של בו שי-לאי, מנהיג בולט בדור המייסדים של המפלגה הקומוניסטית בסין. כיהן כסגן ראש הממשלה. נרדף קשות במהלך מהפכת התרבות ולאחר מכן שוקם פוליטית על ידי דנג שיאופינג. כאחד מ"שמונת הזקנים" בשנות ה-80 וה-90 של המאה ה-20, הוא החזיק בהשפעה פוליטית עצומה. הקשרים הפוליטיים והגיבוי שנתן היוו נדבך שאין לו תחליף בקידומו המהיר של בנו בו שי-לאי בפוליטיקה הסינית.'
    },
    'gukailai': {
      id: 'gukailai',
      name: 'גו קאי-לאי',
      relationship: 'אישה (עורכת דין בכירה לשעבר ואשת עסקים)',
      birthDeath: '1958 – כיום',
      bio: 'גו קאי-לאי היא אשתו השנייה של בו שי-לאי ובתו של הגנרל המהפכני גו ג\'ינג-שנג. למדה באוניברסיטת פקין והקימה משרד עורכי דין מצליח שעסק בליטיגציה מסחרית בינלאומית. בנובמבר 2011 הרעילה למוות את שותפה העסקי הבריטי ניל היבווד בצ\'ונגצ\'ינג בעקבות סכסוכים כספיים מרים. באוגוסט 2012 הורשעה ברצח בכוונה תחילה ונגזר עליה גזר דין מוות על תנאי (שהומר מאוחר יותר למאסר עולם). היא מרצה את עונשה בכלא יאנצ\'נג.'
    },
    'wanglijun': {
      id: 'wanglijun',
      name: 'וואנג לי-ג\'ון',
      relationship: 'סגן / מפקד משטרת צ\'ונגצ\'ינג לשעבר',
      birthDeath: '1959 – כיום',
      bio: 'וואנג לי-ג\'ון הוא לשעבר סגן ראש עיריית צ\'ונגצ\'ינג ומפקד ביטחון הציבור בה. הוא נבחר אישית על ידי בו שי-לאי כדי להוביל את המאבק התקיף בפשע המאורגן ("Smashing Black"). וואנג זכה להכרה לאומית גבוהה. בתחילת 2012, בעקבות עימות עם בו על חקירת רצח ניל היבווד על ידי גו קאי-לאי וחשש לחייו, וואנג ביצע בריחה נואשת לקונסוליה האמריקאית בצ\'נגדו ב-6 בפברואר 2012. מעשה זה היה הטריגר שהביא לקריסתו הדרמטית של בו שי-לאי. בספטמבר 2012 נגזרו עליו 15 שנות מאסר.'
    },
    'neilheywood': {
      id: 'neilheywood',
      name: 'ניל היבווד (Neil Heywood)',
      relationship: 'יועץ עסקי בריטי / איש סוד פיננסי למשפחה',
      birthDeath: '1970 – 2011',
      bio: 'ניל היבווד היה איש עסקים בריטי שעבר לדאליין בשנות ה-90 והפך למקורב של משפחת בו. הוא ניהל זרמים פיננסיים מעבר לים, פעל כנציג נדל"ן יוקרתי בצרפת וסייע בלימודיו של בו גואגואה בהרו ובאוקספורד. בסוף 2011 פרץ סכסוך בינו לבין גו קאי-לאי על עסקת וילה צרפתית. לאחר שהיבווד איים לכאורה על שלומו של בו גואגואה בשל עמלה שלא שולמה, פיתתה אותו גו קאי-לאי למלון בצ\'ונגצ\'ינג והרעילה אותו בציאניד.'
    },
    'boguagua': {
      id: 'boguagua',
      name: 'בו גואגואה',
      relationship: 'בנם השני',
      birthDeath: '1987 – כיום',
      bio: 'בנם של בו שי-לאי וגו קאי-לאי. זכה לחינוך עילית מערבי, והיה לתלמיד הסיני הראשון שהתקבל לבית הספר היוקרתי הארו בלונדון, ולאחר מכן לבליול קולג\' באוקספורד, בית הספר לקביעת מדיניות של הרווארד ותואר דוקטור למשפטים מקולומביה. סגנון חייו הבזבזני הראוותני שימש כראיה מרכזית לקבלת שוחד במשפט של אביו בשנת 2013. כיום הוא מתגורר בחו"ל בקנדה ועובד כיועץ משפטי.'
    }
  }
};

export const timelineEvents: Record<string, TimelineEvent[]> = {
  'zh-CN': [
    {
      id: 'early-years',
      year: '1949 – 1984',
      dateStr: '1949年7月3日',
      title: '红色出身、动荡与教育复苏',
      shortDesc: '由于父亲薄一波受到政治冲击，薄熙来在文革期间历经磨难，文革后进入北京大学并踏入仕途。',
      fullDesc: '薄熙来出生于中共元老家庭。文化大革命期间，其父薄一波被打倒，薄熙来曾被拘留审查达数年。1977年文革结束后，高考恢复，他成功考入北京大学历史系，随后在中国社会科学院研究生院攻读研究生学位。1984年，他主动要求下基层锻炼，被分配至辽宁省金县（后改为金州区）担任县委副书记。他的政治生涯从此在辽宁扎根起航。',
      associatedPeople: ['boyibo'],
      category: 'Early'
    },
    {
      id: 'dalian-gov',
      year: '1993 – 2000',
      dateStr: '1993年 - 2000年',
      title: '主政大连：“北方明珠”与城市名片',
      shortDesc: '薄熙来主政大连期间建立鲜明的政治明星风格，通过标志性的城市绿化、大连国际服装节和超级地产项目提升城市形象。',
      fullDesc: '1993年，薄熙来出任大连市市长，其后继任市委书记。在大连工作的十几年里，他主导了雄心勃勃的城建计划，将工业重镇大连改造成令人瞩目的花园都市，“大连绿化”与“草坪文化”成为其政绩的黄金招牌。他主持修建了亚洲最大的城市广场——星海广场，并在广场中央矗立起象征华夏主权的巨型华表。凭借富有魅力、言辞幽默并擅长与外媒打交道的风格，薄熙来迅速成为备受瞩目的政治明星。',
      associatedPeople: ['gukailai', 'neilheywood'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Dalian_Xinghai_Square.jpg',
      category: 'Dalian'
    },
    {
      id: 'liaoning-governor',
      year: '2001 – 2004',
      dateStr: '2001年 - 2004年',
      title: '出任辽宁省长：重工业基地的艰难转型',
      shortDesc: '升任辽宁省省长后，面临国企改制、失业潮及重大腐败案件（慕马案）的复杂挑战。',
      fullDesc: '2001年，薄熙来升任辽宁省省长。在此期间，他致力于振兴东北老工业基地，主导推进国企改制和外资引进。同时，他必须面对辽宁省严重的下岗失业潮以及沈阳市著名的“慕马案”（前市长慕绥新、副市长马向东涉嫌黑金腐败案）留下的反腐余波。王立军也是在这一时期随着警界重组而进入他的权力圈层。',
      associatedPeople: ['wanglijun'],
      category: 'Liaoning'
    },
    {
      id: 'commerce-minister',
      year: '2004 – 2007',
      dateStr: '2004年 - 2007年',
      title: '掌舵商务部：魅力外交通商大臣',
      shortDesc: '因高超的外语表达、自信的谈判风格以及代表国家在欧美纺织品贸易战中的强势博弈，赢得广泛赞誉。',
      fullDesc: '2004年，薄熙来调入北京出任中国商务部部长。彼时正逢中国入世（WTO）过渡期结束，欧美国家对中国廉价纺织品发起猛烈的反倾销诉讼。薄熙来展现出富有攻击性但又不失从容的谈判家姿态，多次飞往华盛顿与布鲁塞尔进行艰苦拉锯。因其出众的着装、儒雅风度和流利的英语技巧，外媒将其冠以“通商大臣”、“中国魅力外交符号”等称号，政治呼声达到新高。',
      associatedPeople: ['boyibo'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Bo_Xilai_2007.jpg',
      category: 'Commerce'
    },
    {
      id: 'chongqing-model',
      year: '2007 – 2011',
      dateStr: '2007年 - 2011年',
      title: '重庆执政：“唱红打黑”与“重庆模式”',
      shortDesc: '作为重庆市委书记，薄熙来推行极具争议的“重庆模式”，通过大规模唱红歌、暴力打黑及建设巨额公租房，引发了左右思潮的激烈交锋。',
      fullDesc: '2007年，薄熙来入选中共中央政治局委员，出任重庆市委书记。他在重庆实施了震动全国的“重庆模式”：政治上提倡“唱红（唱红色经典歌曲）”，调动集体主义热情；治安上依赖王立军强力“打黑（打击黑社会势力以及背后的官员保护伞）”，逮捕了包括司法局长文强在内的涉黑头目。经济上引入大规模民生和公租房项目。这一模式获得大批左翼学者的热烈吹捧与部分底层民众的狂热支持，但由于打黑被指涉嫌刑讯逼供、剥夺民营企业家合法资产，其法治赤字亦遭到各界的强烈批评。',
      associatedPeople: ['wanglijun', 'gukailai', 'boguagua'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Chongqing_In_the_evening.jpg',
      category: 'Chongqing'
    },
    {
      id: 'the-fall-2012',
      year: '2012',
      dateStr: '2012年2月 - 9月',
      title: '“王立军事件”引爆政治巨震',
      shortDesc: '公安局长王立军私奔美国领事馆，揭发海伍德谋杀案，闪电引发薄熙来政权垮台。',
      fullDesc: '2012年2月6日，前重庆市公安局局长王立军在被薄熙来掌掴和边缘化后，携带机密材料私自前往美国驻成都总领事馆，申请政治避难。王立军被北京安全人员带走后，揭发出谷开来谋杀英国人尼尔·伍德的惊天秘闻。3月15日，中共中央宣布免去薄熙来重庆市委书记职务。4月，其政治局委员职务被暂停，并由纪委立案审查。同月，谷开来因涉嫌故意杀人被逮捕。9月，薄熙来被正式双开。',
      associatedPeople: ['wanglijun', 'gukailai', 'neilheywood'],
      category: 'Fall'
    },
    {
      id: 'trial-sentencing',
      year: '2013',
      dateStr: '2013年8月 - 9月',
      title: '济南世纪审判及秦城禁锢',
      shortDesc: '全国瞩目的公开直播审判，薄熙来在法庭上进行激烈的自我抗辩，最终被判处无期徒刑。',
      fullDesc: '2013年8月22日，薄熙来案在山东省济南市中级人民法院开庭审理。法院打破常规，通过官方微博对庭审进行了高度详实的微文字直播。薄熙来在法庭上情绪沉着，对受贿徐明、瓜分海滨别墅等指控进行了出乎意料的绝地反击甚至全盘否认。然而，由于证人证言扎实（包括谷开来录像和王立军当庭对质），9月22日，法庭作出一审判决，判定其受贿罪、贪污罪、滥用职权罪成立，合并判处无期徒刑，剥夺政治权利终身。2013年10月，山东省高级人民法院驳回上诉，维持原判。薄熙来随即被押往秦城监狱服刑，终结其政治生命。',
      associatedPeople: ['wanglijun', 'gukailai', 'boguagua'],
      category: 'Trial'
    }
  ],
  'zh-Hant': [
    {
      id: 'early-years',
      year: '1949 – 1984',
      dateStr: '1949年7月3日',
      title: '紅色出身、動盪與教育復甦',
      shortDesc: '由於父親薄一波受到政治衝擊，薄熙來在文革期間歷經磨難，文革後進入北京大學並踏入仕途。',
      fullDesc: '薄熙來出生於中共元老家庭。文化大革命期間，其父薄一波被打倒，薄熙來曾被拘留審查達數年。1977年文革結束後，高考恢復，他成功考入北京大學歷史系，隨後在中國社會科學院研究生院攻讀研究生學位。1984年，他主動要求下基層鍛鍊，分配分配至遼寧省金縣（後改為金州區）擔任縣委副書記。他的政治生涯從此在遼寧紮根起航。',
      associatedPeople: ['boyibo'],
      category: 'Early'
    },
    {
      id: 'dalian-gov',
      year: '1993 – 2000',
      dateStr: '1993年 - 2000年',
      title: '主政大連：“北方明珠”與城市名片',
      shortDesc: '薄熙來主政大連期間建立鮮明的政治明星風格，通過標誌性的城市綠化、大連國際服裝節和超級地產項目提升城市形象。',
      fullDesc: '1993年，薄熙來出任大連市市長，其後繼任市委書記。在大連工作的十幾年裡，他主導了雄心勃勃的城建計畫，將工業重鎮大連改造成令人矚目的花園都市，“大連綠化”與“草坪文化”成為其政績的黃金招牌。他主持修建了亞洲最大的城市廣場——星海廣場，並在廣場中央矗立起象徵華夏主權的巨型華表。憑藉富有魅力、言辭幽默並擅長與外媒打交道的風格，薄熙來迅速成為備受矚目的政治明星。',
      associatedPeople: ['gukailai', 'neilheywood'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Dalian_Xinghai_Square.jpg',
      category: 'Dalian'
    },
    {
      id: 'liaoning-governor',
      year: '2001 – 2004',
      dateStr: '2001年 - 2004年',
      title: '出任遼寧省長：重工業基地的艱難轉型',
      shortDesc: '升任遼寧省省長後，面臨國企改製、失業潮及重大腐敗案件（慕馬案）的複雜挑戰。',
      fullDesc: '2001年，薄熙來升任遼寧省省長。在此期間，他致力於振興東北老工業基地，主導推進國企改制和外資引進。同時，他必須面對遼寧省嚴重的下崗失業潮以及沈陽市著名的“慕馬案”（前市長慕綏新、副市長馬向東涉嫌黑金腐敗案）留下的反腐餘波。王立軍也是在這一時期隨著警界重組而進入他的權力圈層。',
      associatedPeople: ['wanglijun'],
      category: 'Liaoning'
    },
    {
      id: 'commerce-minister',
      year: '2004 – 2007',
      dateStr: '2004年 - 2007年',
      title: '掌舵商務部：魅力外交通商大臣',
      shortDesc: '因高超的外語表達、自信的談判風格以及代表國家在歐美紡織品貿易戰中的強勢博弈，贏得廣泛讚譽。',
      fullDesc: '2004年，薄熙來調入北京出任中國商務部部長。彼時正逢中國入世（WTO）過渡期結束，歐美國家對中國廉價紡織品發起猛烈的反傾銷訴訟。薄熙來展現出富有攻擊性但又不失從容的談判家姿態，多次飛往華盛頓與布魯塞爾進行艱苦拉鋸。因其出眾的著裝、儒雅風度和流利的英語技巧，外媒將其冠以“通商大臣”、“中國魅力外交符號”等稱號，政治呼聲達到新高。',
      associatedPeople: ['boyibo'],
      image: 'input_file_1.png',
      category: 'Commerce'
    },
    {
      id: 'chongqing-model',
      year: '2007 – 2011',
      dateStr: '2007年 - 2011年',
      title: '重慶執政：“唱紅打黑”與“重慶模式”',
      shortDesc: '作為重慶市委書記，薄熙來推行極具爭議的“重慶模式”，通過大規模唱紅歌、暴力打黑及建設巨額公租房，引發了左右思潮的激烈交鋒。',
      fullDesc: '2007年，薄熙來入選中共中央政治局委員，出任重慶市委書記。他在重慶實施了震動全國的“重慶模式”：政治上提倡“唱紅（唱紅色經典歌曲）”，調動集體主義熱情；治安上依賴王立軍強力“打黑（打擊黑社會勢力以及背後的官員保護傘）”，逮捕了包括司法局長文強在內的涉黑頭目。經濟上引入大規模民生和公租房項目。這一模式獲得大批左翼學者的熱烈吹捧與部分底層民眾的狂熱支持，但由於打黑被指涉嫌刑訊逼供、剝奪民營企業家合法資產，其法治赤字亦遭到各界的強烈批評。',
      associatedPeople: ['wanglijun', 'gukailai', 'boguagua'],
      image: 'input_file_0.png',
      category: 'Chongqing'
    },
    {
      id: 'the-fall-2012',
      year: '2012',
      dateStr: '2012年2月 - 9月',
      title: '“王立軍事件”引爆政治巨震',
      shortDesc: '公安局長王立軍私奔美國領事館，揭發海伍德謀殺案，閃電引發薄熙來政權垮台。',
      fullDesc: '2012年2月6日，前重慶市公安局局長王立軍在被薄熙來掌摑和邊緣化後，攜帶機密材料私自前往美國駐成都總領事館，申請政治避難。王立軍被北京安全人員帶走後，揭發出穀開來謀殺英國人尼爾·伍德的驚天秘聞。3月15日，中共中央宣布免去薄熙來重慶市委書記職務。4月，其政治局委員職務被暫停，並由紀委立案審查。同月，穀開來因涉嫌故意殺人被逮捕。9月，薄熙來被正式雙開。',
      associatedPeople: ['wanglijun', 'gukailai', 'neilheywood'],
      category: 'Fall'
    },
    {
      id: 'trial-sentencing',
      year: '2013',
      dateStr: '2013年8月 - 9月',
      title: '濟南世紀審判及秦城禁錮',
      shortDesc: '全國矚目的公開直播審判，薄熙來在法庭上進行激烈的自我抗辯，最終被判處無期徒刑。',
      fullDesc: '2013年8月22日，薄熙來案在山東省濟南市中級人民法院開庭審理。法院打破常規，通過官方微博對庭審進行了高度詳實的微文字直播。薄熙來在法庭上情緒沉著，對受賄徐明、瓜分海濱別墅等指控進行了出乎意料的絕地反擊甚至全盤否認。然而，由於證人證言扎實（包括谷開來錄像和王立軍當庭對質），9月22日，法庭作出一審判決，判定其受賄罪、貪污罪、濫用職權罪成立，合併判處無期徒刑，剝奪政治權利終身。2013年10月，山東省高級人民法院駁回上訴，維持原判。薄熙來隨即被押往秦城監獄服刑，終結其政治生命。',
      associatedPeople: ['wanglijun', 'gukailai', 'boguagua'],
      category: 'Trial'
    }
  ],
  'en': [
    {
      id: 'early-years',
      year: '1949 – 1984',
      dateStr: 'July 3, 1949',
      title: 'Ancestry, Tumult & Intellectual Comeback',
      shortDesc: 'Surviving major political persecutions during the Cultural Revolution, Bo later studied at Peking University and entered governmental bureaucracy.',
      fullDesc: 'Born into a high-powered CCP elite family, Bo Xilai saw his comfortable upbringing destroyed by the Cultural Revolution when his father Bo Yibo was denounced. Bo Xilai was detained for several years. Following the resumption of National College Exams (Gaokao) in 1977, he secured admission to Peking University, majoring in world history, and subsequently completed an MA in journalism at CASS. In 1984, he chose to work at the grassroots level, appointed as Vice Party Secretary of Jin County, Liaoning Province, which inaugurated his localized political ascent.',
      associatedPeople: ['boyibo'],
      category: 'Early'
    },
    {
      id: 'dalian-gov',
      year: '1993 – 2000',
      dateStr: '1993 - 2000',
      title: 'The Mayor of Dalian: The Northern Pearl Campaign',
      shortDesc: 'Cultivating an unusually modern and charismatic image, Bo transformed Dalian into a flagship tourist city via extensive municipal upgrades, lawn greening, and real estate masterpieces.',
      fullDesc: 'In 1993, Bo became Mayor of Dalian, eventually appointed as Municipal CCP Secretary. During his time in Dalian, he steered monumental urban makeovers. By phasing out industrial polluters, adding sprawling green spaces, and hosting the ultra-trendy Dalian International Fashion Festival, he made Dalian a "Northern Pearl" garden city. Crucially, he oversaw construction of Xinghai Square (Asia\'s largest plaza) featuring a colossal imperial Huabiao. His media-friendly charm made him a major rising star on the global stage.',
      associatedPeople: ['gukailai', 'neilheywood'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Dalian_Xinghai_Square.jpg',
      category: 'Dalian'
    },
    {
      id: 'liaoning-governor',
      year: '2001 – 2004',
      dateStr: '2001 - 2004',
      title: 'Governor of Liaoning: Reforming the Rust Belt',
      shortDesc: 'Assuming control over Liaoning Province, Bo grappled with massive state enterprise bankruptcies, layoffs, and high-profile corruption crackdowns.',
      fullDesc: 'In 2001, Bo rose to Governor of Liaoning. There, he spearheaded structural economic revamping of traditional rust-belt industrial sectors, pushing through foreign investments. Simultaneously, he had to navigate widespread worker protests and address cleanups following the infamous "Mu-Sui corruption trial" in Shenyang. Under his watch, police administrator Wang Lijun was increasingly brought into his personal network.',
      associatedPeople: ['wanglijun'],
      category: 'Liaoning'
    },
    {
      id: 'commerce-minister',
      year: '2004 – 2007',
      dateStr: '2004 - 2007',
      title: 'Minister of Commerce: Charismatic Trade Envoy',
      shortDesc: 'Renowned for fluent English and articulate diplomatic style during textile disputes with USA and EU, boosting his national prestige.',
      fullDesc: 'Bo was appointed as China’s Minister of Commerce in 2004, just as post-WTO-accession textiles faced massive Western export anti-dumping actions. Moving strategically between Washington and Brussels, Bo proved a confident negotiator who engaged fluidly with foreign diplomats in English. His refined bespoke tailoring and charm earned him nicknames indicating he was "the handsome diplomat on China\'s team."',
      associatedPeople: ['boyibo'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Bo_Xilai_2007.jpg',
      category: 'Commerce'
    },
    {
      id: 'chongqing-model',
      year: '2007 – 2011',
      dateStr: '2007 - 2011',
      title: 'The Chongqing Model: "唱红打黑" Red & Black Campaigns',
      shortDesc: 'As Chongqing Chief, Bo established his iconic political brand through massive socialist revival campaigns, aggressive anti-triad arrests, and heavy subsidized social housing.',
      fullDesc: 'In 2007, Bo joined the CCP Politburo and became Party Secretary of Chongqing. He launched the highly controversial "Chongqing Model". Culturally, he commanded "Sing Red" (revitalizing Maoist revolutionary songs). Legally, he tasked Wang Lijun with "Smash Black" (assertive, ruthless crackdowns on criminal syndicates and corrupt state administrators). Economically, he constructed cheap social housing to help migrants. This earned him soaring adoration from marginalized citizens and neo-leftists, but severe criticisms from liberals who warned of legal violations and human-rights abuses.',
      associatedPeople: ['wanglijun', 'gukailai', 'boguagua'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Chongqing_In_the_evening.jpg',
      category: 'Chongqing'
    },
    {
      id: 'the-fall-2012',
      year: '2012',
      dateStr: 'February - September 2012',
      title: 'The Defection & Demise: Wang Lijun Consular Escape',
      shortDesc: 'Police chief Wang Lijun sought political asylum in the US Chengdu Consulate, leaking the murder of Neil Heywood and triggering Bo\'s political ruin.',
      fullDesc: 'On February 6, 2012, after being slapped and demoted by Bo over murder investigations, Wang Lijun drove secretly to the US Consulate in Chengdu, seeking asylum. Beijing securities took Wang, who laid bare how Gu Kailai poisoned Heywood. In March 2012, Bo was stripped of Chongqing leadership. In April, his Central Command duties were suspended. Gu and Wang were arrested, and Bo was indicted and expelled from the CCP in September.',
      associatedPeople: ['wanglijun', 'gukailai', 'neilheywood'],
      category: 'Fall'
    },
    {
      id: 'trial-sentencing',
      year: '2013',
      dateStr: 'August - September 2013',
      title: 'Jinan Open Trial & Life Sentence',
      shortDesc: 'Defending himself aggressively during a publicized trial broadcasted on social media, Bo was convicted and sentenced to life in Qincheng Prison.',
      fullDesc: 'On August 22, 2013, Bo\'s criminal trial opened at Jinan Intermediate Court. In a surprising departure from traditional political trials, the court published minute-by-minute transcripts on Sino Weibo. Bo mounted a fierce, spirited defense, denying taking bribes and mocking certain confessions. Ultimately, with overwhelming testimonies, the court sentenced him to life imprisonment on September 22, 2013, for corruption, bribery, and abuse of power, a verdict upheld on appeal. He remains incarcerated in elite Qincheng Prison.',
      associatedPeople: ['wanglijun', 'gukailai', 'boguagua'],
      category: 'Trial'
    }
  ],
  'he': [
    {
      id: 'early-years',
      year: '1949 – 1984',
      dateStr: '3 ביולי 1949',
      title: 'ייחוס מהפכני, סערה פוליטית ופריצה אקדמית',
      shortDesc: 'לאחר ששרד רדיפות קשות במהלך מהפכת התרבות, בו שי-לאי השלים לימודים באוניברסיטת פקין והחל את דרכו הציבורית.',
      fullDesc: 'בו שי-לאי נולד למשפחת עילית של המפלגה הקומוניסטית. ילדותו הנוחה נגדעה עם פרוץ מהפכת התרבות, כשאביו בו יי-בו הוקע והושלך לכלא. בו שי-לאי עצמו נעצר ונחקר במשך מספר שנים. עם חידוש בחינות הבגרות והכניסה לאוניברסיטאות ("גאוקאו") ב-1977, הוא התקבל לאוניברסיטת פקין, שם למד היסטוריה, והמשיך לתואר שני בתקשורת מהאקדמיה הסינית למדעי החברה. ב-1984 בחר להתחיל לעבוד מהשטח ומונה לסגן מזכיר המפלגה במחוז ג\'ין שבליאונינג.',
      associatedPeople: ['boyibo'],
      category: 'Early'
    },
    {
      id: 'dalian-gov',
      year: '1993 – 2000',
      dateStr: '1993 - 2000',
      title: 'ראש עיריית דאליין: הפיכתה ל"פנינה הצפונית"',
      shortDesc: 'בו שי-לאי בנה תדמית כריזמטית ויוצאת דופן בנוף הפוליטי, כשהפך את דאליין לעיר גנים באמצעות מיזמי בנייה ופיתוח סביבתי נרחבים.',
      fullDesc: 'בשנת 1993 מונה בו לראש עיריית דאליין, ומאוחר יותר למזכיר המפלגה בה. הוא הוביל שינוי עירוני דרמטי: סגר מפעלים מזהמים, הטמיע מדשאות ענק וייסד את פסטיבל האופנה הבינלאומי של דאליין. הוא פיקח על בניית כיכר שינגהאי (הכיכר העירונית הגדולה באסיה) ובמרכזה עמוד ה"חואביאו" הקיסרי הענקי. הכריזמה שלו והתנהלותו הפתוחה מול התקשורת הזרה הפכו אותו לכוכב פוליטי עולה.',
      associatedPeople: ['gukailai', 'neilheywood'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Dalian_Xinghai_Square.jpg',
      category: 'Dalian'
    },
    {
      id: 'liaoning-governor',
      year: '2001 – 2004',
      dateStr: '2001 - 2004',
      title: 'מושל מחוז ליאונינג: ארגון מחדש של הכלכלה הישנה',
      shortDesc: 'כמושל המחוז, התמודד בו עם פשיטות רגל מסחריות, גלי פיטורים מסיביים ומאבק בשחיתות שלטונית עמוקה.',
      fullDesc: 'ב-2001 מונה בו למושל מחוז ליאונינג. הוא פעל להחייאת אזור התעשייה הכבדה בצפון-מזרח סין ומשך השקעות זרות. במקביל, התמודד עם גל הפגנות עובדים מסיבי ועם ההשלכות הקשות של "פרשת השחיתות של מו-סוי" בשניאנג. במהלך תקופה זו צירף את מפקד המשטרה וואנג לי-ג\'ון למעגל הפנימי שלו.',
      associatedPeople: ['wanglijun'],
      category: 'Liaoning'
    },
    {
      id: 'commerce-minister',
      year: '2004 – 2007',
      dateStr: '2004 - 2007',
      title: 'שר המסחר של סין: שליח דיפלומטי כריזמטי',
      shortDesc: 'בו זכה לשבחים רבים בסין ובעולם בשל כישוריו הדיפלומטיים והאנגלית השוטפת שלו במהלך "מלחמות הטקסטיל" מול ארה"ב והאיחוד האירופי.',
      fullDesc: 'בו מונה לשר המסחר של סין ב-2004, בתקופה שלאחר הצטרפותה של סין לארגון הסחר העולמי (WTO). הוא הוכיח עצמו כנושא ומחליט קשוח ומתוחכם בוושינגטון ובבריסל. דיפלומטיים מערביים כינו אותו "השר הכריזמטי של סין" בזכות חליפותיו המעומלנות והליכותיו המעודנות.',
      associatedPeople: ['boyibo'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Bo_Xilai_2007.jpg',
      category: 'Commerce'
    },
    {
      id: 'chongqing-model',
      year: '2007 – 2011',
      dateStr: '2007 - 2011',
      title: 'מודל צ\'ונגצ\'ינג: קמפיין שרת האדום וריסוק הפשע',
      shortDesc: 'כמזכיר בצ\'ונגצ\'ינג, בו הנהיג את "מודל צ\'ונגצ\'ינג" השנוי במחלוקת - קמפיין תרבותי-לאומני, ריסוק כנופיות הפשע המאורגן ובניית דיור סוציאלי מסיבי.',
      fullDesc: 'בשנת 2007 הצטרף בו לפוליטביורו ומונה למזכיר המפלגה בצ\'ונגצ\'ינג. הוא החל להנהיג את "מודל צ\'ונגצ\'ינג": בעידוד המורשת הסוציאליסטית ("שירת השירים האדומים"), מלחמה חסרת רחמים בפשיעה מאורגנת ("ריסוק השחור" שהובל על ידי וואנג לי-ג\'ון) ובניית עשרות אלפי דירות דיור ציבורי. המודל זכה לפופולריות רבה בקרב השכבות החלשות, אך ספג ביקורת קשה מצד ליברלים על הפרת שלטון החוק וזכויות אדם במהלך חקירות ופגיעה באנשי עסקים פרטיים.',
      associatedPeople: ['wanglijun', 'gukailai', 'boguagua'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Chongqing_In_the_evening.jpg',
      category: 'Chongqing'
    },
    {
      id: 'the-fall-2012',
      year: '2012',
      dateStr: 'פברואר - ספטמבר 2012',
      title: 'הנפילה: הבריחה הדרמטית של וואנג לי-ג\'ון',
      shortDesc: 'מפקד המשטרה נמלט לקונסוליה האמריקאית, חשף את דבר רצח ניל היבווד והוביל לקריסתו המהירה של משטר בו.',
      fullDesc: 'ב-6 בפברואר 2012, לאחר עימות פיזי ודחיקתו על ידי בו שי-לאי, נמלט וואנג לי-ג\'ון לקונסוליה המערבית בצ\'נגדו וביקש מקלט מדיני. וואנג נלקח על ידי כוחות בייג\'ינג וחשף את רצח ניל היבווד על ידי גו קאי-לאי. במרץ 2012 הודח בו מתפקידו בצ\'ונגצ\'ינג, באפריל הושעו סמכויותיו במפלגה, וגו קאי-לאי וואנג לי-ג\'ון נעצרו. בספטמבר 2012 הודח בו רשמית משורות המפלגה.',
      associatedPeople: ['wanglijun', 'gukailai', 'neilheywood'],
      category: 'Fall'
    },
    {
      id: 'trial-sentencing',
      year: '2013',
      dateStr: 'אוגוסט - ספטמבר 2013',
      title: 'משפט המאה בג\'ינאן ומאסר העולם',
      shortDesc: 'לאחר משפט מתוקשר שפרטיו שודרו ברשתות החברתיות ובו בו הגן על עצמו בתקיפות, הוא הורשע ונשלח למאסר עולם בכלא צ\'ינצ\'נג.',
      fullDesc: 'ב-22 באוגוסט 2013 נפתח משפטו הפלילי של בו שי-לאי בבית המשפט בג\'ינאן. באופן מפתיע, בית המשפט פרסם תמלילים חיים דקה אחר דקה ברשת החברתית "סינו וויבו". בו הציג קו הגנה תקיף, הכחיש את האשמות השוחד של שו מינג והתעמת עם וואנג לי-ג\'ון. למרות זאת, על סמך ראיות ועדויות מוצקות, גזר עליו בית המשפט מאסר עולם ב-22 בספטמבר 2013 בגין שוחד, מעילה ושימוש לרעה בסמכות. הוא מרצה את עונשו בכלא העילית צ\'ינצ\'נג.',
      associatedPeople: ['wanglijun', 'gukailai', 'boguagua'],
      category: 'Trial'
    }
  ]
};

export const citationsData: Citation[] = [
  {
    id: "cit-1",
    title: "薄熙来受贿、贪污、滥用职权一案一审判决书",
    source: "山东省济南市中级人民法院 / 新华社",
    date: "2013-09-22",
    url: "http://www.xinhuanet.com"
  },
  {
    id: "cit-2",
    title: "Bo Xilai: Rise and fall of a Chinese political star",
    source: "BBC News",
    date: "2013-09-22",
    url: "https://www.bbc.com/news/world-asia-china-17361234"
  },
  {
    id: "cit-3",
    title: "How the Fall of Bo Xilai Shook China's leadership",
    source: "The New York Times",
    date: "2012-10-22",
    url: "https://www.nytimes.com/interactive/2012/04/18/world/asia/the-downfall-of-bo-xilai.html"
  },
  {
    id: "cit-4",
    title: "【封面报道】谷开来的海外资产拼图：从大连到尼斯别墅的隐秘通道",
    source: "财新周刊 (Caixin)",
    date: "2013-08-26",
    url: "https://www.caixin.com"
  },
  {
    id: "cit-5",
    title: "Murder in the Mansion: The Death of Neil Heywood and Gu Kailai Trial",
    source: "The Wall Street Journal",
    date: "2012-08-20",
    url: "https://www.wsj.com"
  }
];

export const triviaData: Record<string, TriviaItem[]> = {
  'zh-CN': [
    {
      id: "trivia-1",
      title: "大连“草坪狂热”：以草代树的城建争议",
      content: "主政大连期间，薄熙来极其崇尚大面积的大片草坪绿化，大连甚至设立了专门的‘绿化警察’。这种绿化方式被媒体和规划界称为“以草代树”，在展现欧陆风情、提升市容形象的同时，也引发了后续保养成本极高、冬季发黄以及水资源过度消耗等生态学上的广泛争议。"
    },
    {
      id: "trivia-2",
      title: "星海广场的九龙华表：建造与拆除内幕",
      content: "1997年大连星海广场建成，广场正中央树立起一根高19.97米、直径1.997米的巨型汉白玉华表，其底座雕刻有九条巨龙，规格甚至超越了北京天安门广场的华表。根据当时设计方的说法，这象征大连回归并迎接新世纪。然而，如此高规格的建制在传统官场文化中被指有‘僭越’之嫌。2016年8月5日凌晨，该华表在没有公开行政通告的情况下被工程人员连夜拆除拆碎，星海广场中央重新改建为绿地音乐喷泉。"
    },
    {
      id: "trivia-3",
      title: "“情同夫妻”与“一记耳光”的神奇公堂对质",
      content: "在2013年济南中院的庭审中，薄熙来爆出了一系列举国目瞪口呆的惊人细节。他透露自己掌掴王立军是因为发现王立军与妻子谷开来的关系‘非同寻常’、‘如胶似漆’、王更曾写信对谷开来表白，而王立军随后由于害怕他报复而携款出逃。此番辩论彻底击碎了法庭以往刻板严肃的刻板形象，成为国际舆论持久的政治娱乐谈资。"
    },
    {
      id: "trivia-4",
      title: "重庆红色出租车与英伦老爷出租车",
      content: "薄熙来是一个精通城市景观营销的领导者。在执政重庆期间，他为了将重庆打造成现代化名城，下令将全市所有的士统一更换为清一色靓丽的明黄色‘羚羊’或‘天语’三厢车，后来甚至计划引进英国伦敦标志性的黑色老爷出租车，展现一种复古的英伦风范，成为一时新闻热点。"
    }
  ],
  'zh-Hant': [
    {
      id: "trivia-1",
      title: "大連“草坪狂熱”：以草代樹的城建爭議",
      content: "主政大連期間，薄熙來極其崇尚大面積的大片草坪綠化，大連甚至設立了專門的‘綠化警察’。這種綠化方式被媒體和規劃界稱為“以草代樹”，在展現歐陸風情、提升市容形象的同時，也引發了後續保養成本極高、冬季發黃以及水資源過度消耗等生態學上的廣泛爭議。"
    },
    {
      id: "trivia-2",
      title: "星海廣場的九龍華表：建造與拆除內幕",
      content: "1997年大連星海廣場建成，廣場正中央樹立起一根高19.97米、直徑1.997米的巨型漢白玉華表，其底座雕刻有九條巨龍，規格甚至超越了北京天安門廣場的華表。根據當時設計方的說法，這象徵大連回歸並迎接新世紀。然而，如此高規格的建制在傳統官場文化中被指有‘僭越’之嫌。2016年8月5日凌晨，該華表在沒有公開行政通告的情況下被工程人員連夜拆除拆碎，星海廣場中央重新改建為綠地音樂噴泉。"
    },
    {
      id: "trivia-3",
      title: "“情同夫妻”與“一記耳光”的神奇公堂對質",
      content: "在2013年濟南中院的庭審中，薄熙來爆出了一系列舉國目瞪口呆的驚人細節。他透露自己掌管王立軍是因為發現王立軍與妻子谷開來的關係‘非同尋常’、‘如膠似漆’、王更曾寫信對谷開來表白，而王立軍隨後由於害怕他報復而攜款出逃。此番辯論徹底擊碎了法庭以往刻板嚴肅的刻板形象，成為國際輿論持久的政治娛樂談資。"
    },
    {
      id: "trivia-4",
      title: "重慶紅色出租車與英倫老爺出租車",
      content: "薄熙來是一個精通城市景觀營銷的領導者。在執政重慶期間，他為了將重慶打造為現代化名城，下令將全市所有的士統一更換為清一色靚麗的明黃色‘羚羊’或‘天語’三廂車，後來甚至計劃引進英國倫敦標誌性的黑色老爺出租車，展現一種復古的英倫風範，成為一時新聞熱點。"
    }
  ],
  'en': [
    {
      id: "trivia-1",
      title: "Grass Over Trees: Dalian's Lawn Controversy",
      content: "While leading Dalian, Bo Xilai had a famous obsession with expansive Western-style green lawns. He even set up specialized 'Green Police' units to patrol grass fields. This was criticized by urban environmentalists as ecology-insincere 'grass over trees,' which looked fancy and European but incurred exorbitant caretaking costs, dried out during winters, and drained massive local water reserves."
    },
    {
      id: "trivia-2",
      title: "The Xinghai Square Huabiao: Midnight Demolition",
      content: "In 1997, the massive Xinghai Square was opened, centering a giant white marble ceremonial Huabiao column (19.97 meters tall, 1.997 meters in diameter) carved with nine intricate dragons. Structurally, it exceeded the specifications of the official Huabiao in Tiananmen Square, Beijing. This grandeur was viewed by standard political traditionalists as a sign of Hubris ('Jianyue'). At midnight on August 5, 2016, without any prior administrative warning, the Huabiao was suddenly demolished by city contractors, replaced quickly by an electronic musical fountain."
    },
    {
      id: "trivia-3",
      title: "The Slap and the Love Triangle: High-Court Revelations",
      content: "During his trial in 2013, Bo shocked the nation by exposing intimate household details. He asserted that his breakdown with Wang Lijun was not a core geopolitical plot, but because Wang and his wife Gu Kailai were 'extremely close, like glue.' Bo alleged that Wang had written an emotional love letter to Gu and subsequently fled to the American Consulate because he feared Bo's wrath after his advances were exposed. This defense turned the highly rigid trial into an international soap opera."
    },
    {
      id: "trivia-4",
      title: "Sovereign Yellow Cabs & Classic London Taxis",
      content: "Bo was a master of grand municipal optics. In Chongqing, to transform the mountainous city into a contemporary international hub, he ordered all city cabs replaced with uniform brilliant yellow Suzuki swallow taxis. Later, he drew massive headlines by trying to import fleets of iconic black British London classic cabs to重庆, demonstrating his love for grand Euro-centric marketing stunts."
    }
  ],
  'he': [
    {
      id: "trivia-1",
      title: "דשא על חשבון עצים: שיגעון המדשאות של דאליין",
      content: "במהלך שלטונו בדאליין, בו שי-לאי גילה תשוקה יוצאת דופן למדשאות ענק בסגנון אירופי ואף הקים יחידות 'משטרת ירוק' מיוחדות שיפטרלו סביבן. מהנדסי סביבה ביקרו מהלך זה כ'דשא במקום עצים', מה שהעניק לעיר מראה אירופי אך גרר עלויות תחזוקה אסטרונומיות, פגע באגירת מים מקומית והוביל להצהבת המדשאות בחורף הטיפוסי הסיני."
    },
    {
      id: "trivia-2",
      title: "עמוד החואביאו בכיכר שינגהאי: הריסה לילית מסתורית",
      content: "ב-1997 נחנכה כיכר שינגהאי ובמרכזה עמוד 'חואביאו' משיש לבן בגובה 19.97 מטרים המעוטר בתשעה דרקונים קיסריים. ממדיו עלו על אלו של עמודי ה'חואביאו' הרשמיים בכיכר טיאנאנמן בבייג'ינג, מה שנתפס על ידי שמרנים פוליטיים כצעד של יוהרה קיצונית. בליל ה-5 באוגוסט 2016, ללא התראה מוקדמת, נהרס העמוד כליל באישון לילה על ידי קבלני עירייה והוחלף במזרקה מוזיקלית."
    },
    {
      id: "trivia-3",
      title: "הסטירה ומשולש האהבה: חשיפות דרמטיות בבית המשפט",
      content: "במהלך משפטו הגלוי ב-2013, בו הדהים את הציבור כשהתייחס לפרטים אינטימיים ביותר מחיי משפחתו. הוא טען שהקרע עם וואנג לי-ג'ון לא נבע מקונספירציה לאומית רשמית, אלא מכך שוואנג ואשתו גו קאי-לאי היו 'קרובים ביותר, כמו דבק חם'. בו טען כי וואנג שלח מכתב אהבה מרגש לגו קאי-לאי ונמלט לקונסוליה האמריקאית מפחד מנקמתו של בו. חשיפות אלו הפכו את המשפט הנוקשה לאופרת סבון בינלאומית."
    },
    {
      id: "trivia-4",
      title: "מוניות צהובות בולטות ומוניות לונדוניות בריטיות",
      content: "בו היה מומחה במיתוג עירוני גרנדיוזי. בצ'ונגצ'ינג, כדי להפוך את העיר ההררית למטרופולין בינלאומי, הורה להחליף את כל מוניות העיר לצבע צהוב זוהר אחיד ומרהיב. מאוחר יותר משך תשומת לב תקשורתית כשניסה לייבא צי של מוניות לונדון שחורות קלאסיות כדי להעניק לעיר אופי בריטי ייחודי."
    }
  ]
};
