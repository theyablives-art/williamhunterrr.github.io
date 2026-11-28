export type Language = 'en' | 'ar';

export interface StrengthItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | 'scan-search'
    | 'compass'
    | 'eye'
    | 'lock'
    | 'message-square'
    | 'users'
    | 'scale'
    | 'refresh-cw';
}

export interface TranslationContent {
  dir: 'ltr' | 'rtl';
  agencyName: string;
  agencyAbbr: string;
  classificationLabel: string;
  gate: {
    title: string;
    subtitle: string;
    applicant: string;
    button: string;
    hint: string;
  };
  nav: {
    english: string;
    arabic: string;
    myStrengths: string;
    personnel: string;
    askAi: string;
  };
  hero: {
    applicantLabel: string;
    firstName: string;
    lastName: string;
    fullNameSingleLine: string;
    roleTitle: string;
    ageLabel: string;
    ageValue: string;
    nationLabel: string;
    nationValue: string;
    tribeLabel: string;
    tribeValue: string;
    summary: string;
    openCvButton: string;
    clickCharacterPrompt: string;
    characterAlt: string;
  };
  cv: {
    heading: string;
    subheading: string;
    close: string;
    sections: {
      personalDetails: {
        number: string;
        title: string;
        fullNameLabel: string;
        fullNameValue: string;
        ageLabel: string;
        ageValue: string;
        nationLabel: string;
        nationValue: string;
        tribeLabel: string;
        tribeValue: string;
        positionLabel: string;
        positionValue: string;
      };
      professionalProfile: {
        number: string;
        title: string;
        paragraphs: string[];
      };
      professionalExperience: {
        number: string;
        title: string;
        statusLabel: string;
        statusValue: string;
        description: string;
      };
      coreStrengths: {
        number: string;
        title: string;
        items: StrengthItem[];
      };
      applicationStatement: {
        number: string;
        title: string;
        paragraphs: string[];
        applicantLabel: string;
        applicantValue: string;
        positionLabel: string;
        positionValue: string;
      };
      applicantDeclaration: {
        number: string;
        title: string;
        statement: string;
        signatureText: string;
        signatureLabel: string;
        sealLabel: string;
      };
    };
  };
  strengthsPanel: {
    title: string;
    subtitle: string;
    close: string;
  };
  personnelPanel: {
    title: string;
    subtitle: string;
    close: string;
    applicantLabel: string;
    applicantValue: string;
    departmentLabel: string;
    departmentValue: string;
    applicationLabel: string;
    applicationValue: string;
    statusLabel: string;
    statusValue: string;
    notice: string;
  };
  footer: {
    agency: string;
    portal: string;
    division: string;
  };
  askAi: {
    title: string;
    subtitle: string;
    rulesHeading: string;
    rules: Array<{ label: string; text: string }>;
    continueButton: string;
    robotGreeting: string;
    robotSubtext: string;
    inputPlaceholder: string;
    sendButton: string;
    thinkingLabel: string;
    suggestionsLabel: string;
    suggestions: string[];
    viewRules: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    dir: 'ltr',
    agencyName: 'INTERNATIONAL AFFAIRS AGENCY',
    agencyAbbr: 'IAA',
    classificationLabel: 'APPLICATION FILE — CONFIDENTIAL',
    gate: {
      title: 'INTERNATIONAL AFFAIRS AGENCY',
      subtitle: 'APPLICATION FILE — CONFIDENTIAL',
      applicant: 'WILLIAM HUNTER — IAA INTELLIGENCE AGENT (M.T)',
      button: 'CLICK TO VIEW',
      hint: 'SELECT TO OPEN CLASSIFIED RECRUITMENT PORTAL',
    },
    nav: {
      english: 'ENGLISH',
      arabic: 'العربية',
      myStrengths: 'MY STRENGTHS',
      personnel: 'PERSONNEL',
      askAi: 'ASK AI',
    },
    hero: {
      applicantLabel: 'APPLICANT',
      firstName: 'WILLIAM',
      lastName: 'HUNTER',
      fullNameSingleLine: 'WILLIAM HUNTER',
      roleTitle: 'IAA INTELLIGENCE AGENT (M.T)',
      ageLabel: 'AGE',
      ageValue: '24 YEARS',
      nationLabel: 'NATION',
      nationValue: 'UNITED EMIRATES',
      tribeLabel: 'TRIBE',
      tribeValue: 'ALMUHAIRI (ALM)',
      summary:
        'Applying for appointment as an Intelligence Agent (M.T) within the International Affairs Agency.',
      openCvButton: 'OPEN CURRICULUM VITAE',
      clickCharacterPrompt: 'CLICK TO VIEW APPLICANT FILE',
      characterAlt: 'William Hunter — IAA Intelligence Agent (M.T) Applicant',
    },
    cv: {
      heading: 'CURRICULUM VITAE',
      subheading: 'INTERNATIONAL AFFAIRS AGENCY',
      close: 'CLOSE',
      sections: {
        personalDetails: {
          number: '01',
          title: 'PERSONAL DETAILS',
          fullNameLabel: 'FULL NAME',
          fullNameValue: 'William Hunter',
          ageLabel: 'AGE',
          ageValue: '24 Years',
          nationLabel: 'NATION',
          nationValue: 'United Emirates',
          tribeLabel: 'TRIBE (AL SABILAH)',
          tribeValue: 'Almuhairi (ALM)',
          positionLabel: 'POSITION SOUGHT',
          positionValue: 'I.A.A. Intelligence Agent (M.T)',
        },
        professionalProfile: {
          number: '02',
          title: 'PROFESSIONAL PROFILE',
          paragraphs: [
            'A disciplined and dedicated applicant seeking appointment as an Intelligence Agent (M.T) within the International Affairs Agency. Committed to professionalism, confidentiality, operational discipline, analytical thinking, and the responsibilities of intelligence service.',
            'Seeking the opportunity to contribute to the agency through dedication, sound judgment, teamwork, and respect for classified information.',
          ],
        },
        professionalExperience: {
          number: '03',
          title: 'PROFESSIONAL EXPERIENCE',
          statusLabel: 'APPLICANT STATUS',
          statusValue: 'IAA Recruitment Applicant',
          description:
            'Currently applying for the position of I.A.A. Intelligence Agent (M.T). Previous agency service has not been provided.',
        },
        coreStrengths: {
          number: '04',
          title: 'CORE STRENGTHS',
          items: [
            {
              id: 'analysis',
              number: '01',
              title: 'INTELLIGENCE ANALYSIS',
              description:
                'Ability to assess information, recognize patterns and support informed decision-making.',
              iconName: 'scan-search',
            },
            {
              id: 'strategic',
              number: '02',
              title: 'STRATEGIC THINKING',
              description:
                'Ability to approach challenging situations with careful planning and sound judgment.',
              iconName: 'compass',
            },
            {
              id: 'observation',
              number: '03',
              title: 'OBSERVATION',
              description:
                'Attention to detail and awareness of surrounding situations.',
              iconName: 'eye',
            },
            {
              id: 'confidentiality',
              number: '04',
              title: 'CONFIDENTIALITY',
              description:
                'Understanding the importance of discretion and handling sensitive information responsibly.',
              iconName: 'lock',
            },
            {
              id: 'communication',
              number: '05',
              title: 'COMMUNICATION',
              description:
                'Professional communication and cooperation with team members.',
              iconName: 'message-square',
            },
            {
              id: 'teamwork',
              number: '06',
              title: 'TEAMWORK',
              description:
                'Ability to work effectively with others toward shared objectives.',
              iconName: 'users',
            },
            {
              id: 'decision',
              number: '07',
              title: 'DECISION-MAKING',
              description:
                'Maintaining a thoughtful and disciplined approach when facing difficult situations.',
              iconName: 'scale',
            },
            {
              id: 'adaptability',
              number: '08',
              title: 'ADAPTABILITY',
              description:
                'Ability to adapt to changing environments and operational requirements.',
              iconName: 'refresh-cw',
            },
          ],
        },
        applicationStatement: {
          number: '05',
          title: 'APPLICATION STATEMENT',
          paragraphs: [
            'I am seeking the opportunity to join the International Affairs Agency as an Intelligence Agent (M.T).',
            'I am committed to demonstrating discipline, professionalism, confidentiality, responsibility and dedication to the agency.',
            "I understand the importance of trust, teamwork, careful judgment and respect for the agency's standards.",
          ],
          applicantLabel: 'APPLICANT',
          applicantValue: 'WILLIAM HUNTER',
          positionLabel: 'POSITION',
          positionValue: 'IAA INTELLIGENCE AGENT (M.T)',
        },
        applicantDeclaration: {
          number: '06',
          title: 'APPLICANT DECLARATION',
          statement:
            'I hereby confirm that the information presented in this application reflects the details provided by the applicant.',
          signatureText: 'William Hunter',
          signatureLabel: 'APPLICANT SIGNATURE',
          sealLabel: 'IAA SEAL',
        },
      },
    },
    strengthsPanel: {
      title: 'MY STRENGTHS',
      subtitle: 'CORE COMPETENCIES & OPERATIONAL QUALITIES',
      close: 'CLOSE',
    },
    personnelPanel: {
      title: 'PERSONNEL',
      subtitle: 'APPLICANT RECORD SUMMARY',
      close: 'CLOSE',
      applicantLabel: 'APPLICANT',
      applicantValue: 'William Hunter',
      departmentLabel: 'DEPARTMENT',
      departmentValue: 'Intelligence Division',
      applicationLabel: 'APPLICATION',
      applicationValue: 'Intelligence Agent (M.T)',
      statusLabel: 'STATUS',
      statusValue: 'Application Submitted / Applicant Profile',
      notice:
        'This file represents an active recruitment application under review. It does not constitute official appointment or employment.',
    },
    footer: {
      agency: 'INTERNATIONAL AFFAIRS AGENCY',
      portal: 'CONFIDENTIAL APPLICATION PORTAL',
      division: 'IAA — INTELLIGENCE DIVISION',
    },
    askAi: {
      title: 'Ask AI',
      subtitle: 'IAA APPLICANT INTELLIGENCE BRIEFING',
      rulesHeading: 'INQUIRY RULES & CONDUCT',
      rules: [
        {
          label: 'First Rule',
          text: "Don't Ask Silly Question",
        },
        {
          label: 'Second Rule',
          text: "Don't Ask Him Any Personal Question",
        },
        {
          label: 'Third Rule',
          text: 'Be Respectful Because William Hunter Is Watching Everything',
        },
        {
          label: 'Last Rule',
          text: 'Just Ask About William Hunter',
        },
      ],
      continueButton: 'CLICK TO CONTINUE',
      robotGreeting: 'I am here to answer anything about William Hunter',
      robotSubtext: 'Ask your question in English or Arabic.',
      inputPlaceholder: 'Ask a question about William Hunter (English or العربية)...',
      sendButton: 'SEND',
      thinkingLabel: 'Reviewing applicant file...',
      suggestionsLabel: 'SUGGESTED INQUIRIES',
      suggestions: [
        'What position is William Hunter applying for?',
        'What are his core strengths?',
        'Does he have any prior agency service?',
        'ما هي نقاط قوة ويليام هنتر؟',
      ],
      viewRules: 'VIEW RULES',
    },
  },
  ar: {
    dir: 'rtl',
    agencyName: 'وكالة الشؤون الدولية',
    agencyAbbr: 'IAA',
    classificationLabel: 'ملف التقديم — سري',
    gate: {
      title: 'وكالة الشؤون الدولية',
      subtitle: 'ملف التقديم — سري',
      applicant: 'ويليام هنتر — وكيل استخبارات وكالة الشؤون الدولية (م.ت)',
      button: 'اضغط للعرض',
      hint: 'اضغط لفتح بوابة التقديم السرية',
    },
    nav: {
      english: 'ENGLISH',
      arabic: 'العربية',
      myStrengths: 'نقاط قوتي',
      personnel: 'الأفراد',
      askAi: 'اسأل الذكاء الاصطناعي',
    },
    hero: {
      applicantLabel: 'مقدم الطلب',
      firstName: 'ويليام',
      lastName: 'هنتر',
      fullNameSingleLine: 'ويليام هنتر',
      roleTitle: 'وكيل استخبارات — وكالة الشؤون الدولية (م.ت)',
      ageLabel: 'العمر',
      ageValue: '24 عاماً',
      nationLabel: 'الدولة',
      nationValue: 'الإمارات العربية المتحدة',
      tribeLabel: 'القبيلة',
      tribeValue: 'المهيري (ALM)',
      summary:
        'أتقدم بطلب التعيين بصفة وكيل استخبارات (م.ت) ضمن وكالة الشؤون الدولية.',
      openCvButton: 'عرض السيرة الذاتية',
      clickCharacterPrompt: 'اضغط لعرض ملف مقدم الطلب',
      characterAlt: 'ويليام هنتر — متقدم لوظيفة وكيل استخبارات في وكالة الشؤون الدولية (م.ت)',
    },
    cv: {
      heading: 'السيرة الذاتية',
      subheading: 'وكالة الشؤون الدولية',
      close: 'إغلاق',
      sections: {
        personalDetails: {
          number: '01',
          title: 'البيانات الشخصية',
          fullNameLabel: 'الاسم الكامل',
          fullNameValue: 'ويليام هنتر',
          ageLabel: 'العمر',
          ageValue: '24 عاماً',
          nationLabel: 'الدولة',
          nationValue: 'الإمارات العربية المتحدة',
          tribeLabel: 'القبيلة',
          tribeValue: 'المهيري (ALM)',
          positionLabel: 'الوظيفة المطلوبة',
          positionValue: 'وكيل استخبارات — وكالة الشؤون الدولية (م.ت)',
        },
        professionalProfile: {
          number: '02',
          title: 'الملف المهني',
          paragraphs: [
            'متقدم منضبط وملتزم يسعى للتعيين بصفة وكيل استخبارات (م.ت) ضمن وكالة الشؤون الدولية. ملتزم بالاحترافية والسرية والانضباط الميداني والتفكير التحليلي ومسؤوليات العمل الاستخباراتي.',
            'أتطلع إلى فرصة الإسهام في الوكالة من خلال التفاني، وحسن التقدير، والعمل الجماعي، واحترام المعلومات السرية.',
          ],
        },
        professionalExperience: {
          number: '03',
          title: 'الخبرات المهنية',
          statusLabel: 'حالة المتقدم',
          statusValue: 'متقدم للتجنيد في وكالة الشؤون الدولية',
          description:
            'يتقدم حالياً لشغل منصب وكيل استخبارات — وكالة الشؤون الدولية (م.ت). لم يتم تقديم سجل خدمة سابق في الوكالة.',
        },
        coreStrengths: {
          number: '04',
          title: 'نقاط القوة الأساسية',
          items: [
            {
              id: 'analysis',
              number: '01',
              title: 'التحليل الاستخباراتي',
              description:
                'القدرة على تقييم المعلومات واكتشاف الأنماط ودعم اتخاذ القرارات المدروسة.',
              iconName: 'scan-search',
            },
            {
              id: 'strategic',
              number: '02',
              title: 'التفكير الاستراتيجي',
              description:
                'القدرة على التعامل مع المواقف الصعبة بالتخطيط الدقيق والحكم السليم.',
              iconName: 'compass',
            },
            {
              id: 'observation',
              number: '03',
              title: 'قوة الملاحظة',
              description:
                'الاهتمام بالتفاصيل والوعي الدقيق بالظروف والمواقف المحيطة.',
              iconName: 'eye',
            },
            {
              id: 'confidentiality',
              number: '04',
              title: 'السرية والكتمان',
              description:
                'إدراك أهمية التكتم والتعامل مع المعلومات الحساسة بمسؤولية تامة.',
              iconName: 'lock',
            },
            {
              id: 'communication',
              number: '05',
              title: 'التواصل الفعّال',
              description:
                'التواصل المهني الواضح والتعاون البنّاء مع أعضاء الفريق.',
              iconName: 'message-square',
            },
            {
              id: 'teamwork',
              number: '06',
              title: 'العمل الجماعي',
              description:
                'القدرة على العمل بفاعلية مع الآخرين لتحقيق الأهداف المشتركة.',
              iconName: 'users',
            },
            {
              id: 'decision',
              number: '07',
              title: 'اتخاذ القرار',
              description:
                'الحفاظ على نهج متزن ومنضبط عند مواجهة المواقف الدقيقة والصعبة.',
              iconName: 'scale',
            },
            {
              id: 'adaptability',
              number: '08',
              title: 'المرونة والتكيف',
              description:
                'القدرة على التكيف السريع مع البيئات المتغيرة والمتطلبات الميدانية.',
              iconName: 'refresh-cw',
            },
          ],
        },
        applicationStatement: {
          number: '05',
          title: 'بيان التقديم',
          paragraphs: [
            'أسعى للحصول على فرصة الانضمام إلى وكالة الشؤون الدولية بصفة وكيل استخبارات (م.ت).',
            'ألتزم بإظهار الانضباط والاحترافية والسرية والمسؤولية والتفاني التام في خدمة الوكالة.',
            'أدرك تماماً أهمية الثقة والعمل الجماعي وحسن التقدير واحترام معايير الوكالة.',
          ],
          applicantLabel: 'مقدم الطلب',
          applicantValue: 'ويليام هنتر',
          positionLabel: 'المنصب',
          positionValue: 'وكيل استخبارات — وكالة الشؤون الدولية (م.ت)',
        },
        applicantDeclaration: {
          number: '06',
          title: 'إقرار مقدم الطلب',
          statement:
            'أقرّ بموجب هذا أن المعلومات الواردة في هذا الطلب تعكس البيانات المقدمة من مقدم الطلب.',
          signatureText: 'ويليام هنتر',
          signatureLabel: 'توقيع مقدم الطلب',
          sealLabel: 'ختم وكالة الشؤون الدولية',
        },
      },
    },
    strengthsPanel: {
      title: 'نقاط قوتي',
      subtitle: 'الكفاءات الأساسية والمهارات الميدانية',
      close: 'إغلاق',
    },
    personnelPanel: {
      title: 'الأفراد',
      subtitle: 'ملخص سجل مقدم الطلب',
      close: 'إغلاق',
      applicantLabel: 'مقدم الطلب',
      applicantValue: 'ويليام هنتر',
      departmentLabel: 'القسم',
      departmentValue: 'قسم الاستخبارات',
      applicationLabel: 'الطلب',
      applicationValue: 'وكيل استخبارات (م.ت)',
      statusLabel: 'الحالة',
      statusValue: 'تم تقديم الطلب / ملف متقدم',
      notice:
        'يمثل هذا السجل طلب توظيف قيد المراجعة فقط، ولا يُعد تعييناً رسمياً أو توظيفاً معتمداً لدى الوكالة.',
    },
    footer: {
      agency: 'وكالة الشؤون الدولية',
      portal: 'بوابة التقديم السرية',
      division: 'وكالة الشؤون الدولية — قسم الاستخبارات',
    },
    askAi: {
      title: 'اسأل الذكاء الاصطناعي',
      subtitle: 'الاستعلام عن ملف المتقدم في وكالة الشؤون الدولية',
      rulesHeading: 'قواعد وضوابط الاستفسار',
      rules: [
        {
          label: 'القاعدة الأولى',
          text: 'لا تطرح أسئلة سخيفة',
        },
        {
          label: 'القاعدة الثانية',
          text: 'لا تطرح عليه أي أسئلة شخصية',
        },
        {
          label: 'القاعدة الثالثة',
          text: 'كن محترماً لأن ويليام هنتر يراقب كل شيء',
        },
        {
          label: 'القاعدة الأخيرة',
          text: 'اسأل فقط عن ويليام هنتر',
        },
      ],
      continueButton: 'اضغط للمتابعة',
      robotGreeting: 'أنا هنا للإجابة عن أي شيء يخص ويليام هنتر',
      robotSubtext: 'يمكنك كتابة سؤالك باللغة العربية أو الإنجليزية.',
      inputPlaceholder: 'اكتب سؤالك عن ويليام هنتر (بالعربية أو English)...',
      sendButton: 'إرسال',
      thinkingLabel: 'جاري مراجعة ملف المتقدم...',
      suggestionsLabel: 'أسئلة مقترحة',
      suggestions: [
        'ما هي الوظيفة التي يتقدم لها ويليام هنتر؟',
        'ما هي نقاط القوة الأساسية لديه؟',
        'هل لديه خدمة سابقة في وكالات أخرى؟',
        'What are William Hunter’s strengths?',
      ],
      viewRules: 'عرض القواعد',
    },
  },
};
