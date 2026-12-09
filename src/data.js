import allTechnoImg from './componants/img/AllTechno.png';
import NileCare from './componants/img/NileCare.jpg';
import JobPortal from './componants/img/JobPortal.png';
import ElAnisCare from './componants/img/ElAnisCare.png';
import EgyGuide from './componants/img/EgyGuide.png';
import Engoy from './componants/img/Engoy.png';
import PlantDisease from './componants/img/PlantDisease.jpg';
import one from './componants/img/img/1.jpg';
import four from './componants/img/img/4.jpg';
import five from './componants/img/img/5.jpeg';

/*
  PROJECT DATA
  - English and Arabic content
  - Existing properties are preserved for backward compatibility.
  - Deep case-study sections are based only on the supplied project data.
  - null means the supplied information does not establish that detail.
*/

const bilingual = (en, ar) => ({ en, ar });

export const projects = [
  {
    id: 'nilecare',
    title: 'NileCare – Healthcare Management Platform',
    titleAr: 'NileCare – منصة إدارة الرعاية الصحية',
    category: 'Full Stack',
    image: NileCare,

    stack: ['Next.js', 'React', 'Node.js', 'Express.js', 'MongoDB'],

    summary:
      'A multi-role healthcare platform covering administration, clinical, patient, finance, and support workflows.',
    summaryAr:
      'منصة رعاية صحية متعددة الأدوار تغطي الإدارة والعمليات الطبية والمرضى والشؤون المالية والدعم.',

    details:
      'Designed and integrated a multi-role healthcare platform with authentication, role-based permissions, audit logs, notifications, and reliable data workflows. Added offline queuing and automatic synchronization to improve reliability and prevent duplicate transactions.',
    detailsAr:
      'تصميم ودمج منصة رعاية صحية متعددة الأدوار تتضمن المصادقة والصلاحيات حسب الدور وسجلات التدقيق والإشعارات وسير البيانات، مع دعم قائمة انتظار للعمل دون اتصال ومزامنة تلقائية لرفع الاعتمادية ومنع تكرار المعاملات.',

    features: [
      'Multi-role workflows',
      'Authentication & RBAC',
      'Audit logs and notifications',
      'Offline queue and automatic sync'
    ],
    featuresAr: [
      'سير عمل متعدد الأدوار',
      'المصادقة وإدارة الصلاحيات (RBAC)',
      'سجلات التدقيق والإشعارات',
      'العمل دون اتصال والمزامنة التلقائية'
    ],

    caseStudy: {
      overview: bilingual(
        'NileCare is a multi-role healthcare management platform. Its stated scope covers administration, clinical, patient, finance, and support workflows.',
        'NileCare هي منصة لإدارة الرعاية الصحية متعددة الأدوار. ويشمل نطاقها المعلن عمليات الإدارة والعمليات الطبية والمرضى والشؤون المالية والدعم.'
      ),

      scope: bilingual(
        'The project information identifies five workflow areas: administration, clinical operations, patients, finance, and support.',
        'تحدد معلومات المشروع خمسة مجالات لسير العمل: الإدارة والعمليات الطبية والمرضى والشؤون المالية والدعم.'
      ),

      contributions: bilingual(
        'Designed and integrated the multi-role platform and its authentication, role-based permissions, audit logs, notifications, and data workflows. Added offline queuing and automatic synchronization.',
        'تصميم ودمج المنصة متعددة الأدوار، وتنفيذ المصادقة والصلاحيات حسب الدور وسجلات التدقيق والإشعارات وتدفقات البيانات. كما تمت إضافة قائمة انتظار للعمل دون اتصال والمزامنة التلقائية.'
      ),

      modules: bilingual(
        [
          'Administration workflows',
          'Clinical workflows',
          'Patient workflows',
          'Finance workflows',
          'Support workflows'
        ],
        [
          'عمليات الإدارة',
          'العمليات الطبية',
          'عمليات المرضى',
          'العمليات المالية',
          'عمليات الدعم'
        ]
      ),

      technicalBreakdown: [
        {
          area: bilingual('Frontend', 'الواجهة الأمامية'),
          technologies: ['Next.js', 'React'],
          description: bilingual(
            'The supplied project information identifies Next.js and React as frontend technologies. More detailed UI implementation information was not provided.',
            'تحدد معلومات المشروع Next.js وReact كتقنيات للواجهة الأمامية. لم تُقدَّم تفاصيل إضافية عن تنفيذ الواجهات.'
          )
        },
        {
          area: bilingual('Backend', 'الخلفية'),
          technologies: ['Node.js', 'Express.js'],
          description: bilingual(
            'The supplied stack identifies Node.js and Express.js. The project details also confirm authentication, permissions, audit logs, notifications, and synchronization workflows.',
            'تحدد التقنيات المستخدمة Node.js وExpress.js. كما تؤكد تفاصيل المشروع وجود المصادقة والصلاحيات وسجلات التدقيق والإشعارات وعمليات المزامنة.'
          )
        },
        {
          area: bilingual('Database', 'قاعدة البيانات'),
          technologies: ['MongoDB'],
          description: bilingual(
            'MongoDB is listed in the project stack. Collection structure, schemas, and relationships were not specified in the supplied information.',
            'تظهر MongoDB ضمن التقنيات المستخدمة. لم يتم توضيح بنية المجموعات أو المخططات أو العلاقات في المعلومات المتاحة.'
          )
        },
        {
          area: bilingual('Reliability', 'موثوقية النظام'),
          technologies: ['Offline queue', 'Automatic synchronization'],
          description: bilingual(
            'An offline queue and automatic synchronization were added to improve reliability and prevent duplicate transactions.',
            'تمت إضافة قائمة انتظار للعمل دون اتصال ومزامنة تلقائية لتحسين موثوقية النظام ومنع تكرار المعاملات.'
          )
        }
      ],

      security: bilingual(
        [
          'Authentication',
          'Role-Based Access Control (RBAC)',
          'Audit logs'
        ],
        [
          'المصادقة',
          'التحكم في الوصول حسب الدور (RBAC)',
          'سجلات التدقيق'
        ]
      ),

      challengesAndSolutions: [
        {
          challenge: bilingual(
            'Maintaining reliable data workflows.',
            'الحفاظ على موثوقية تدفقات البيانات.'
          ),
          solution: bilingual(
            'Offline queuing and automatic synchronization were added.',
            'تمت إضافة قائمة انتظار للعمل دون اتصال ومزامنة تلقائية.'
          )
        },
        {
          challenge: bilingual(
            'Preventing duplicate transactions.',
            'منع تكرار المعاملات.'
          ),
          solution: bilingual(
            'The project details explicitly identify duplicate-transaction prevention as an outcome of the offline queue and synchronization work.',
            'تذكر تفاصيل المشروع صراحةً أن منع تكرار المعاملات من أهداف تنفيذ قائمة الانتظار والمزامنة.'
          )
        }
      ],

      outcomes: bilingual(
        [
          'Multi-role healthcare workflows',
          'Authentication and role-based permissions',
          'Audit logs and notifications',
          'Offline queuing and automatic synchronization',
          'Improved reliability and duplicate-transaction prevention'
        ],
        [
          'سير عمل للرعاية الصحية متعدد الأدوار',
          'المصادقة والصلاحيات حسب الدور',
          'سجلات التدقيق والإشعارات',
          'قائمة انتظار دون اتصال ومزامنة تلقائية',
          'تحسين الموثوقية ومنع تكرار المعاملات'
        ]
      ),

      notSpecified: bilingual(
        [
          'Detailed database schema and collection relationships',
          'Exact API endpoints and request/response contracts',
          'Specific authentication protocol or token implementation',
          'Payment provider or financial transaction implementation details',
          'Deployment environment and infrastructure',
          'Automated test coverage and performance metrics'
        ],
        [
          'تفاصيل مخطط قاعدة البيانات والعلاقات بين المجموعات',
          'مسارات API وعقود الطلبات والاستجابات',
          'بروتوكول المصادقة أو تفاصيل تنفيذ الرموز',
          'مزود الدفع أو تفاصيل تنفيذ المعاملات المالية',
          'بيئة النشر والبنية التحتية',
          'تغطية الاختبارات الآلية ومقاييس الأداء'
        ]
      )
    },

    live: null,
    github: null,
    gallery: [NileCare]
  },

  {
    id: 'egy-guide',
    title: 'Egy Guide – Tourism Guidance Platform',
    titleAr: 'Egy Guide – منصة الإرشاد السياحي',
    category: 'Full Stack',
    image: EgyGuide,

    stack: ['Next.js', 'React Native', 'Node.js', 'Express.js', 'MongoDB'],

    summary:
      'Graduation project combining mobile and web experiences for tourism guidance.',
    summaryAr:
      'مشروع تخرج يجمع بين تطبيق الهاتف والويب لتقديم خدمات الإرشاد السياحي.',

    details:
      'Led technical planning, system analysis, architecture, implementation, integration, and testing. Built mobile and web interfaces, backend services, database models, and REST APIs with booking, messaging, verification, notifications, and access control.',
    detailsAr:
      'قيادة التخطيط التقني وتحليل النظام وتصميم المعمارية والتنفيذ والدمج والاختبار. يشمل واجهات الويب وتطبيق الهاتف وخدمات الخلفية ونماذج قواعد البيانات وواجهات REST APIs مع الحجز والمراسلة والتحقق والإشعارات والتحكم في الوصول.',

    features: [
      'Mobile and web interfaces',
      'Booking and messaging',
      'Verification and notifications',
      'REST APIs and access control'
    ],
    featuresAr: [
      'واجهات للويب والهاتف',
      'الحجز والمراسلة',
      'التحقق والإشعارات',
      'واجهات REST والتحكم في الوصول'
    ],

    caseStudy: {
      overview: bilingual(
        'Egy Guide is a graduation project that combines mobile and web experiences for tourism guidance.',
        'Egy Guide هو مشروع تخرج يجمع بين تجربة تطبيق الهاتف والويب لتقديم خدمات الإرشاد السياحي.'
      ),

      scope: bilingual(
        'The project includes web and mobile interfaces, backend services, database models, and REST APIs. Its documented workflows include booking, messaging, verification, notifications, and access control.',
        'يشمل المشروع واجهات الويب والهاتف وخدمات الخلفية ونماذج قواعد البيانات وواجهات REST APIs. وتتضمن العمليات الموثقة الحجز والمراسلة والتحقق والإشعارات والتحكم في الوصول.'
      ),

      contributions: bilingual(
        'Led technical planning, system analysis, architecture, implementation, integration, and testing. Built the mobile and web interfaces, backend services, database models, and REST APIs.',
        'قيادة التخطيط التقني وتحليل النظام والمعمارية والتنفيذ والدمج والاختبار. وتطوير واجهات الهاتف والويب وخدمات الخلفية ونماذج قواعد البيانات وواجهات REST APIs.'
      ),

      modules: bilingual(
        [
          'Web experience',
          'Mobile experience',
          'Booking',
          'Messaging',
          'Verification',
          'Notifications',
          'Access control'
        ],
        [
          'تجربة الويب',
          'تجربة الهاتف',
          'الحجز',
          'المراسلة',
          'التحقق',
          'الإشعارات',
          'التحكم في الوصول'
        ]
      ),

      technicalBreakdown: [
        {
          area: bilingual('Web frontend', 'واجهة الويب'),
          technologies: ['Next.js'],
          description: bilingual(
            'Next.js is listed in the supplied technology stack for the web experience.',
            'تظهر Next.js ضمن التقنيات المستخدمة لتجربة الويب.'
          )
        },
        {
          area: bilingual('Mobile application', 'تطبيق الهاتف'),
          technologies: ['React Native'],
          description: bilingual(
            'React Native is listed as the mobile application technology.',
            'تظهر React Native كتقنية مستخدمة في تطبيق الهاتف.'
          )
        },
        {
          area: bilingual('Backend', 'الخلفية'),
          technologies: ['Node.js', 'Express.js', 'REST APIs'],
          description: bilingual(
            'The project includes Node.js and Express.js backend services and REST APIs.',
            'يتضمن المشروع خدمات خلفية باستخدام Node.js وExpress.js وواجهات REST APIs.'
          )
        },
        {
          area: bilingual('Database', 'قاعدة البيانات'),
          technologies: ['MongoDB'],
          description: bilingual(
            'MongoDB is listed in the stack, and database models are included in the documented project scope. Specific schemas were not supplied.',
            'تظهر MongoDB ضمن التقنيات، كما يتضمن نطاق المشروع نماذج لقواعد البيانات. لم يتم تقديم تفاصيل المخططات.'
          )
        }
      ],

      security: bilingual(
        ['Verification', 'Access control'],
        ['التحقق', 'التحكم في الوصول']
      ),

      challengesAndSolutions: [
        {
          challenge: bilingual(
            'Coordinating web and mobile experiences.',
            'تنسيق تجربة الويب مع تطبيق الهاتف.'
          ),
          solution: bilingual(
            'The project was planned and implemented with both web and mobile interfaces integrated with backend services.',
            'تم التخطيط للمشروع وتنفيذه بواجهات للويب والهاتف متكاملة مع خدمات الخلفية.'
          )
        },
        {
          challenge: bilingual(
            'Integrating multiple tourism-related workflows.',
            'دمج عمليات متعددة مرتبطة بخدمات الإرشاد السياحي.'
          ),
          solution: bilingual(
            'The documented solution includes booking, messaging, verification, notifications, and access control.',
            'يتضمن الحل الموثق الحجز والمراسلة والتحقق والإشعارات والتحكم في الوصول.'
          )
        }
      ],

      outcomes: bilingual(
        [
          'Combined web and mobile experiences',
          'Backend services and database models',
          'REST API integration',
          'Booking and messaging workflows',
          'Verification, notifications, and access control'
        ],
        [
          'تجربة تجمع بين الويب والهاتف',
          'خدمات خلفية ونماذج قواعد بيانات',
          'تكامل واجهات REST APIs',
          'عمليات الحجز والمراسلة',
          'التحقق والإشعارات والتحكم في الوصول'
        ]
      ),

      notSpecified: bilingual(
        [
          'Detailed user roles and permission matrix',
          'Database schemas and relationships',
          'Exact API endpoint list',
          'Payment or map integration details',
          'Deployment details and live URL',
          'Quantitative testing or performance results'
        ],
        [
          'تفاصيل أدوار المستخدمين ومصفوفة الصلاحيات',
          'مخططات قواعد البيانات والعلاقات',
          'قائمة مسارات API بالتفصيل',
          'تفاصيل تكامل الدفع أو الخرائط',
          'تفاصيل النشر والرابط المباشر',
          'نتائج الاختبارات أو الأداء الرقمية'
        ]
      )
    },

    live: null,
    github: null,
    gallery: [EgyGuide]
  },

  {
    id: 'job-portal',
    title: 'Job Portal for Students and Graduates',
    titleAr: 'منصة توظيف الطلاب والخريجين',
    category: 'Full Stack',
    image: JobPortal,

    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],

    summary:
      'A role-based job platform for searching, applying to, and tracking opportunities.',
    summaryAr:
      'منصة توظيف متعددة الأدوار للبحث عن الفرص الوظيفية والتقديم عليها ومتابعتها.',

    details:
      'Built job search and filtering, CV uploads, application tracking, and administrative workflows.',
    detailsAr:
      'تطوير البحث عن الوظائف وتصفيتها ورفع السير الذاتية وتتبع طلبات التقديم ولوحات وسير عمل الإدارة.',

    features: [
      'Job search and filtering',
      'CV uploads',
      'Application tracking',
      'Admin workflows'
    ],
    featuresAr: [
      'البحث عن الوظائف وتصفيتها',
      'رفع السير الذاتية',
      'متابعة طلبات التقديم',
      'سير عمل الإدارة'
    ],

    caseStudy: {
      overview: bilingual(
        'A job portal for students and graduates. The platform supports searching and filtering opportunities, submitting applications, uploading CVs, and tracking applications.',
        'منصة توظيف للطلاب والخريجين. تدعم البحث عن الفرص وتصفيتها والتقديم عليها ورفع السير الذاتية ومتابعة طلبات التقديم.'
      ),

      scope: bilingual(
        'The documented scope includes job search, filtering, CV uploads, application tracking, and administrative workflows. The platform is described as role-based.',
        'يشمل النطاق الموثق البحث عن الوظائف وتصفيتها ورفع السير الذاتية ومتابعة طلبات التقديم وسير عمل الإدارة. كما وُصفت المنصة بأنها متعددة الأدوار.'
      ),

      contributions: bilingual(
        'Built the job search and filtering functionality, CV upload workflow, application tracking, and administrative workflows.',
        'تطوير وظائف البحث عن الوظائف وتصفيتها ورفع السير الذاتية وتتبع طلبات التقديم وسير عمل الإدارة.'
      ),

      modules: bilingual(
        [
          'Job search',
          'Job filtering',
          'CV uploads',
          'Application tracking',
          'Administrative workflows'
        ],
        [
          'البحث عن الوظائف',
          'تصفية الوظائف',
          'رفع السير الذاتية',
          'متابعة طلبات التقديم',
          'سير عمل الإدارة'
        ]
      ),

      technicalBreakdown: [
        {
          area: bilingual('Frontend', 'الواجهة الأمامية'),
          technologies: ['React'],
          description: bilingual(
            'React is the listed frontend technology. Detailed page structure and component implementation were not provided.',
            'تظهر React كتقنية الواجهة الأمامية. لم يتم تقديم تفاصيل بنية الصفحات أو تنفيذ المكونات.'
          )
        },
        {
          area: bilingual('Backend', 'الخلفية'),
          technologies: ['Node.js', 'Express.js'],
          description: bilingual(
            'Node.js and Express.js are the listed backend technologies. Specific API routes and service structure were not supplied.',
            'تظهر Node.js وExpress.js كتقنيات الخلفية. لم يتم تقديم مسارات API أو بنية الخدمات بالتفصيل.'
          )
        },
        {
          area: bilingual('Database', 'قاعدة البيانات'),
          technologies: ['MongoDB'],
          description: bilingual(
            'MongoDB is listed in the technology stack. The database schema was not provided.',
            'تظهر MongoDB ضمن التقنيات المستخدمة. لم يتم تقديم مخطط قاعدة البيانات.'
          )
        }
      ],

      security: bilingual(
        [
          'The project is described as role-based.',
          'Detailed authentication and authorization mechanisms were not specified.'
        ],
        [
          'وُصفت المنصة بأنها متعددة الأدوار.',
          'لم يتم تحديد آليات المصادقة والتفويض بالتفصيل.'
        ]
      ),

      challengesAndSolutions: [
        {
          challenge: bilingual(
            'Organizing the job discovery and application process.',
            'تنظيم عملية البحث عن الوظائف والتقديم عليها.'
          ),
          solution: bilingual(
            'The documented features include job search, filtering, CV uploads, and application tracking.',
            'تشمل الخصائص الموثقة البحث عن الوظائف وتصفيتها ورفع السير الذاتية ومتابعة الطلبات.'
          )
        },
        {
          challenge: bilingual(
            'Supporting administrative workflows.',
            'دعم سير العمل الإداري.'
          ),
          solution: bilingual(
            'Administrative workflows are included in the documented project features.',
            'تتضمن خصائص المشروع الموثقة سير عمل خاصًا بالإدارة.'
          )
        }
      ],

      outcomes: bilingual(
        [
          'Job discovery and filtering',
          'CV upload capability',
          'Application tracking',
          'Administrative workflows',
          'Role-based platform'
        ],
        [
          'البحث عن الوظائف وتصفيتها',
          'إمكانية رفع السير الذاتية',
          'متابعة طلبات التقديم',
          'سير عمل الإدارة',
          'منصة متعددة الأدوار'
        ]
      ),

      notSpecified: bilingual(
        [
          'Exact user roles and permissions',
          'CV file formats, storage provider, and validation rules',
          'Detailed job and application database schemas',
          'Authentication implementation',
          'API endpoint documentation',
          'Deployment URL and source repository',
          'Testing and performance metrics'
        ],
        [
          'أدوار المستخدمين والصلاحيات بالتحديد',
          'تنسيقات ملفات السيرة الذاتية ومكان تخزينها وقواعد التحقق',
          'مخططات بيانات الوظائف والطلبات بالتفصيل',
          'تفاصيل تنفيذ المصادقة',
          'توثيق مسارات API',
          'رابط النشر ومستودع الكود',
          'الاختبارات ومقاييس الأداء'
        ]
      )
    },

    live: null,
    github: null,
    gallery: [JobPortal]
  },

  {
    id: 'all-techno',
    title: 'All Techno – E-commerce Platform',
    titleAr: 'All Techno – منصة تجارة إلكترونية',
    category: 'Full Stack',
    image: allTechnoImg,

    stack: ['React', 'Redux', 'Node.js', 'Express.js', 'MongoDB'],

    summary:
      'A responsive e-commerce experience with product catalog, cart, and checkout workflows.',
    summaryAr:
      'تجربة تجارة إلكترونية متجاوبة تشمل عرض المنتجات وسلة التسوق وإتمام الطلبات.',

    details:
      'Developed product catalog, cart, checkout, authentication, and administration features for a responsive e-commerce platform.',
    detailsAr:
      'تطوير كتالوج المنتجات وسلة التسوق وإتمام الطلب والمصادقة وخصائص الإدارة لمنصة تجارة إلكترونية متجاوبة.',

    features: [
      'Product catalog',
      'Cart and checkout',
      'Authentication',
      'Admin features'
    ],
    featuresAr: [
      'كتالوج المنتجات',
      'السلة وإتمام الطلب',
      'المصادقة وحسابات المستخدمين',
      'خصائص الإدارة'
    ],

    caseStudy: {
      overview: bilingual(
        'All Techno is a responsive e-commerce platform with a product catalog, shopping cart, checkout workflow, authentication, and administration features.',
        'All Techno هي منصة تجارة إلكترونية متجاوبة تتضمن كتالوج المنتجات وسلة التسوق وإتمام الطلبات والمصادقة وخصائص الإدارة.'
      ),

      scope: bilingual(
        'The documented project scope covers product catalog functionality, cart and checkout workflows, authentication, and administrative features.',
        'يشمل نطاق المشروع الموثق وظائف كتالوج المنتجات وعمليات السلة وإتمام الطلبات والمصادقة وخصائص الإدارة.'
      ),

      contributions: bilingual(
        'Developed the product catalog, cart, checkout, authentication, and administration features.',
        'تطوير كتالوج المنتجات والسلة وإتمام الطلبات والمصادقة وخصائص الإدارة.'
      ),

      modules: bilingual(
        [
          'Product catalog',
          'Shopping cart',
          'Checkout',
          'Authentication',
          'Administration'
        ],
        [
          'كتالوج المنتجات',
          'سلة التسوق',
          'إتمام الطلب',
          'المصادقة',
          'الإدارة'
        ]
      ),

      technicalBreakdown: [
        {
          area: bilingual('Frontend', 'الواجهة الأمامية'),
          technologies: ['React', 'Redux'],
          description: bilingual(
            'React and Redux are listed in the project stack. Redux is identified as a technology used in the application; detailed state slices and store structure were not supplied.',
            'تظهر React وRedux ضمن تقنيات المشروع. لم يتم تقديم تفاصيل تقسيم الحالة أو بنية المتجر.'
          )
        },
        {
          area: bilingual('Backend', 'الخلفية'),
          technologies: ['Node.js', 'Express.js'],
          description: bilingual(
            'Node.js and Express.js are listed in the project stack. Detailed API routes and backend service contracts were not supplied.',
            'تظهر Node.js وExpress.js ضمن تقنيات المشروع. لم يتم تقديم تفاصيل مسارات API أو عقود خدمات الخلفية.'
          )
        },
        {
          area: bilingual('Database', 'قاعدة البيانات'),
          technologies: ['MongoDB'],
          description: bilingual(
            'MongoDB is listed in the project stack. Collection schemas and relationships were not provided.',
            'تظهر MongoDB ضمن تقنيات المشروع. لم يتم تقديم مخططات المجموعات أو العلاقات.'
          )
        }
      ],

      security: bilingual(
        ['Authentication'],
        ['المصادقة']
      ),

      challengesAndSolutions: [
        {
          challenge: bilingual(
            'Connecting product browsing, cart, and checkout functionality.',
            'ربط تصفح المنتجات بوظائف السلة وإتمام الطلب.'
          ),
          solution: bilingual(
            'The documented implementation includes the product catalog, cart, and checkout features as parts of the e-commerce platform.',
            'يتضمن التنفيذ الموثق كتالوج المنتجات والسلة وإتمام الطلب كأجزاء من منصة التجارة الإلكترونية.'
          )
        }
      ],

      outcomes: bilingual(
        [
          'Responsive e-commerce platform',
          'Product catalog',
          'Cart and checkout workflows',
          'Authentication',
          'Administration features'
        ],
        [
          'منصة تجارة إلكترونية متجاوبة',
          'كتالوج المنتجات',
          'عمليات السلة وإتمام الطلب',
          'المصادقة',
          'خصائص الإدارة'
        ]
      ),

      notSpecified: bilingual(
        [
          'Payment gateway and payment methods',
          'Order lifecycle and fulfillment details',
          'Product variant and inventory rules',
          'Detailed database schemas',
          'Authentication protocol and authorization rules',
          'API endpoint documentation',
          'Automated tests and performance metrics'
        ],
        [
          'بوابة الدفع ووسائل الدفع',
          'مراحل الطلب وتفاصيل تنفيذه',
          'قواعد أنواع المنتجات والمخزون',
          'مخططات قاعدة البيانات بالتفصيل',
          'بروتوكول المصادقة وقواعد التفويض',
          'توثيق مسارات API',
          'الاختبارات الآلية ومقاييس الأداء'
        ]
      )
    },

    live: 'https://ahmedosamasamir.github.io/AllTechno/',
    github: 'https://github.com/ahmedosamasamir/AllTechno',
    gallery: [allTechnoImg]
  },

  {
    id: 'elanis-care',
    title: 'ElAnis Care – Freelance Services Marketplace',
    titleAr: 'ElAnis Care – سوق الخدمات المستقلة',
    category: 'Full Stack',
    image: ElAnisCare,

    stack: ['React', 'ASP.NET Core', 'C#', 'SQL Server'],

    summary:
      'A marketplace connecting clients with independent service providers.',
    summaryAr:
      'منصة تربط العملاء بمقدمي الخدمات المستقلة بسلاسة.',

    details:
      'Developed service-provider search, profiles, service requests, payments, ratings, and role-based dashboards.',
    detailsAr:
      'تطوير البحث عن مقدمي الخدمات والملفات التعريفية وطلبات الخدمات والمدفوعات والتقييمات ولوحات التحكم حسب الدور.',

    features: [
      'Provider search and profiles',
      'Service requests',
      'Payments and ratings',
      'Role-based dashboards'
    ],
    featuresAr: [
      'البحث وملفات مقدمي الخدمات',
      'إدارة طلبات الخدمات',
      'المدفوعات والتقييمات',
      'لوحات تحكم حسب الدور'
    ],

    caseStudy: {
      overview: bilingual(
        'ElAnis Care is a freelance services marketplace connecting clients with independent service providers.',
        'ElAnis Care هي منصة لسوق الخدمات المستقلة تربط العملاء بمقدمي الخدمات.'
      ),

      scope: bilingual(
        'The documented functionality includes service-provider search, provider profiles, service requests, payments, ratings, and role-based dashboards.',
        'تشمل الوظائف الموثقة البحث عن مقدمي الخدمات وملفاتهم الشخصية وطلبات الخدمات والمدفوعات والتقييمات ولوحات التحكم حسب الدور.'
      ),

      contributions: bilingual(
        'Developed provider search, profiles, service requests, payment-related functionality, ratings, and role-based dashboards using the listed technology stack.',
        'تطوير البحث عن مقدمي الخدمات وملفاتهم الشخصية وطلبات الخدمات ووظائف المدفوعات والتقييمات ولوحات التحكم حسب الدور باستخدام التقنيات المحددة للمشروع.'
      ),

      modules: bilingual(
        [
          'Provider discovery',
          'Provider profiles',
          'Service requests',
          'Payments',
          'Ratings',
          'Role-based dashboards'
        ],
        [
          'البحث عن مقدمي الخدمات',
          'ملفات مقدمي الخدمات',
          'طلبات الخدمات',
          'المدفوعات',
          'التقييمات',
          'لوحات التحكم حسب الدور'
        ]
      ),

      technicalBreakdown: [
        {
          area: bilingual('Frontend', 'الواجهة الأمامية'),
          technologies: ['React'],
          description: bilingual(
            'React is listed as the frontend technology. Detailed component and page structure was not supplied.',
            'تظهر React كتقنية الواجهة الأمامية. لم يتم تقديم تفاصيل المكونات أو بنية الصفحات.'
          )
        },
        {
          area: bilingual('Backend', 'الخلفية'),
          technologies: ['ASP.NET Core', 'C#'],
          description: bilingual(
            'The project stack identifies ASP.NET Core and C# for backend development. Specific API structure was not supplied.',
            'تحدد تقنيات المشروع ASP.NET Core وC# لتطوير الخلفية. لم يتم تقديم بنية API بالتفصيل.'
          )
        },
        {
          area: bilingual('Database', 'قاعدة البيانات'),
          technologies: ['SQL Server'],
          description: bilingual(
            'SQL Server is the listed database technology. Table design and relationships were not supplied.',
            'تظهر SQL Server كتقنية قاعدة البيانات. لم يتم تقديم تصميم الجداول والعلاقات.'
          )
        }
      ],

      security: bilingual(
        [
          'Role-based dashboards are documented.',
          'Specific authentication and authorization implementation details were not supplied.'
        ],
        [
          'تم توثيق لوحات تحكم حسب الدور.',
          'لم يتم تقديم تفاصيل تنفيذ المصادقة والتفويض.'
        ]
      ),

      challengesAndSolutions: [
        {
          challenge: bilingual(
            'Connecting clients with independent service providers.',
            'ربط العملاء بمقدمي الخدمات المستقلة.'
          ),
          solution: bilingual(
            'The documented platform provides provider search and profiles.',
            'توفر المنصة الموثقة البحث عن مقدمي الخدمات وملفاتهم الشخصية.'
          )
        },
        {
          challenge: bilingual(
            'Organizing service requests and related user workflows.',
            'تنظيم طلبات الخدمات وتدفقات العمل المرتبطة بالمستخدمين.'
          ),
          solution: bilingual(
            'The documented features include service requests and role-based dashboards.',
            'تشمل الخصائص الموثقة طلبات الخدمات ولوحات التحكم حسب الدور.'
          )
        }
      ],

      outcomes: bilingual(
        [
          'Client and provider marketplace',
          'Provider search and profiles',
          'Service request management',
          'Payment-related functionality',
          'Ratings',
          'Role-based dashboards'
        ],
        [
          'سوق يربط العملاء بمقدمي الخدمات',
          'البحث عن مقدمي الخدمات وملفاتهم',
          'إدارة طلبات الخدمات',
          'وظائف مرتبطة بالمدفوعات',
          'التقييمات',
          'لوحات تحكم حسب الدور'
        ]
      ),

      notSpecified: bilingual(
        [
          'Payment gateway, provider, and transaction lifecycle',
          'Exact user roles and permission matrix',
          'Database tables and relationships',
          'API endpoint documentation',
          'Authentication implementation details',
          'Deployment URL and repository',
          'Testing and performance metrics'
        ],
        [
          'بوابة الدفع ومزود الخدمة ودورة المعاملة',
          'أدوار المستخدمين ومصفوفة الصلاحيات بالتحديد',
          'جداول قاعدة البيانات والعلاقات',
          'توثيق مسارات API',
          'تفاصيل تنفيذ المصادقة',
          'رابط النشر ومستودع المشروع',
          'الاختبارات ومقاييس الأداء'
        ]
      )
    },

    live: null,
    github: null,
    gallery: [ElAnisCare]
  },

  {
    id: 'plant-disease',
    title: 'Plant Disease Detection',
    titleAr: 'اكتشاف أمراض النباتات',
    category: 'AI & Machine Learning',
    image: PlantDisease,

    stack: ['Python', 'TensorFlow', 'CNN', 'KNN', 'OpenCV'],

    summary:
      'A machine-learning project for classifying plant diseases from leaf images.',
    summaryAr:
      'مشروع تعلّم آلي لتصنيف أمراض النباتات اعتمادًا على صور الأوراق.',

    details:
      'Trained and evaluated machine-learning models to classify plant diseases from leaf images.',
    detailsAr:
      'تدريب وتقييم نماذج تعلّم الآلة لتصنيف أمراض النباتات من صور الأوراق مع معالجة الصور وتحسين الدقة.',

    features: [
      'Leaf image processing',
      'CNN and KNN models',
      'Model training and evaluation'
    ],
    featuresAr: [
      'معالجة صور الأوراق',
      'نماذج CNN وKNN',
      'تدريب النماذج وتقييمها'
    ],

    caseStudy: {
      overview: bilingual(
        'A machine-learning project that classifies plant diseases using images of plant leaves.',
        'مشروع لتعلم الآلة يصنف أمراض النباتات اعتمادًا على صور أوراق النباتات.'
      ),

      scope: bilingual(
        'The documented scope includes leaf image processing, CNN and KNN models, model training, and model evaluation.',
        'يشمل النطاق الموثق معالجة صور الأوراق ونماذج CNN وKNN وتدريب النماذج وتقييمها.'
      ),

      contributions: bilingual(
        'Trained and evaluated machine-learning models for plant disease classification from leaf images.',
        'تدريب وتقييم نماذج تعلم الآلة لتصنيف أمراض النباتات من صور الأوراق.'
      ),

      modules: bilingual(
        [
          'Leaf image processing',
          'CNN model',
          'KNN model',
          'Model training',
          'Model evaluation'
        ],
        [
          'معالجة صور الأوراق',
          'نموذج CNN',
          'نموذج KNN',
          'تدريب النماذج',
          'تقييم النماذج'
        ]
      ),

      technicalBreakdown: [
        {
          area: bilingual('Programming', 'لغة البرمجة'),
          technologies: ['Python'],
          description: bilingual(
            'Python is the listed programming language for the project.',
            'تظهر Python كلغة البرمجة المستخدمة في المشروع.'
          )
        },
        {
          area: bilingual('Machine learning', 'تعلم الآلة'),
          technologies: ['TensorFlow', 'CNN', 'KNN'],
          description: bilingual(
            'The project information identifies TensorFlow, CNN, and KNN as part of the machine-learning stack. Model configuration and hyperparameters were not supplied.',
            'تحدد معلومات المشروع TensorFlow وCNN وKNN ضمن تقنيات تعلم الآلة. لم يتم تقديم إعدادات النماذج أو المعاملات الفائقة.'
          )
        },
        {
          area: bilingual('Image processing', 'معالجة الصور'),
          technologies: ['OpenCV'],
          description: bilingual(
            'OpenCV is listed in the stack, and leaf image processing is a documented project feature.',
            'تظهر OpenCV ضمن التقنيات، كما أن معالجة صور الأوراق من خصائص المشروع الموثقة.'
          )
        }
      ],

      security: null,

      challengesAndSolutions: [
        {
          challenge: bilingual(
            'Classifying plant diseases from leaf images.',
            'تصنيف أمراض النباتات من صور الأوراق.'
          ),
          solution: bilingual(
            'The documented approach uses machine-learning models, including CNN and KNN, with model training and evaluation.',
            'يعتمد النهج الموثق على نماذج تعلم الآلة، ومنها CNN وKNN، مع تدريب النماذج وتقييمها.'
          )
        }
      ],

      outcomes: bilingual(
        [
          'Leaf image processing workflow',
          'CNN and KNN model usage',
          'Model training',
          'Model evaluation'
        ],
        [
          'سير عمل لمعالجة صور الأوراق',
          'استخدام نماذج CNN وKNN',
          'تدريب النماذج',
          'تقييم النماذج'
        ]
      ),

      notSpecified: bilingual(
        [
          'Plant species and disease class list',
          'Dataset source, size, and split',
          'Image preprocessing steps and parameters',
          'CNN architecture and training configuration',
          'KNN feature representation and parameter values',
          'Accuracy, precision, recall, and confusion matrix',
          'Inference interface or deployment details'
        ],
        [
          'أنواع النباتات وقائمة فئات الأمراض',
          'مصدر مجموعة البيانات وحجمها وتقسيمها',
          'خطوات معالجة الصور ومعاملاتها',
          'معمارية CNN وإعدادات التدريب',
          'تمثيل الخصائص في KNN وقيم المعاملات',
          'الدقة وPrecision وRecall ومصفوفة الالتباس',
          'واجهة التنبؤ أو تفاصيل النشر'
        ]
      )
    },

    live: null,
    github: null,
    gallery: [PlantDisease]
  },

  {
    id: 'enjoy',
    title: 'Enjoy – E-commerce Platform',
    titleAr: 'Enjoy – منصة تجارة إلكترونية',
    category: 'Full Stack',
    image: Engoy,

    stack: ['React', 'Redux', 'Node.js', 'Express.js', 'MongoDB'],

    summary:
      'A responsive e-commerce experience with product catalog, cart, and checkout workflows.',
    summaryAr:
      'تجربة تجارة إلكترونية متجاوبة تشمل المنتجات وسلة التسوق وإتمام الطلبات.',

    details:
      'Developed product catalog, cart, checkout, authentication, and administration features for a responsive e-commerce platform.',
    detailsAr:
      'تطوير كتالوج المنتجات وسلة التسوق وإتمام الطلب والمصادقة وخصائص الإدارة لمنصة تجارة إلكترونية متجاوبة.',

    features: [
      'Product catalog',
      'Cart and checkout',
      'Authentication',
      'Admin features'
    ],
    featuresAr: [
      'كتالوج المنتجات',
      'السلة وإتمام الطلب',
      'المصادقة وحسابات المستخدمين',
      'خصائص الإدارة'
    ],

    caseStudy: {
      overview: bilingual(
        'Enjoy is a responsive e-commerce platform with product catalog, shopping cart, checkout, authentication, and administration features.',
        'Enjoy هي منصة تجارة إلكترونية متجاوبة تتضمن كتالوج المنتجات وسلة التسوق وإتمام الطلبات والمصادقة وخصائص الإدارة.'
      ),

      scope: bilingual(
        'The supplied project description documents product catalog, cart, checkout, authentication, and administration functionality.',
        'يوثق وصف المشروع كتالوج المنتجات والسلة وإتمام الطلبات والمصادقة والوظائف الإدارية.'
      ),

      contributions: bilingual(
        'Developed the product catalog, cart, checkout, authentication, and administration features.',
        'تطوير كتالوج المنتجات والسلة وإتمام الطلبات والمصادقة وخصائص الإدارة.'
      ),

      modules: bilingual(
        [
          'Product catalog',
          'Shopping cart',
          'Checkout',
          'Authentication',
          'Administration'
        ],
        [
          'كتالوج المنتجات',
          'سلة التسوق',
          'إتمام الطلب',
          'المصادقة',
          'الإدارة'
        ]
      ),

      technicalBreakdown: [
        {
          area: bilingual('Frontend', 'الواجهة الأمامية'),
          technologies: ['React', 'Redux'],
          description: bilingual(
            'React and Redux are listed in the project technology stack. Detailed component structure and Redux store configuration were not supplied.',
            'تظهر React وRedux ضمن تقنيات المشروع. لم يتم تقديم تفاصيل بنية المكونات أو إعداد Redux Store.'
          )
        },
        {
          area: bilingual('Backend', 'الخلفية'),
          technologies: ['Node.js', 'Express.js'],
          description: bilingual(
            'Node.js and Express.js are listed in the project stack. Specific API routes and service contracts were not supplied.',
            'تظهر Node.js وExpress.js ضمن تقنيات المشروع. لم يتم تقديم مسارات API أو عقود الخدمات بالتفصيل.'
          )
        },
        {
          area: bilingual('Database', 'قاعدة البيانات'),
          technologies: ['MongoDB'],
          description: bilingual(
            'MongoDB is listed in the technology stack. Database schema details were not supplied.',
            'تظهر MongoDB ضمن التقنيات المستخدمة. لم يتم تقديم تفاصيل مخطط قاعدة البيانات.'
          )
        }
      ],

      security: bilingual(
        ['Authentication'],
        ['المصادقة']
      ),

      challengesAndSolutions: [
        {
          challenge: bilingual(
            'Providing connected product catalog, cart, and checkout workflows.',
            'توفير عمليات مترابطة لكتالوج المنتجات والسلة وإتمام الطلب.'
          ),
          solution: bilingual(
            'The documented implementation includes product catalog, cart, and checkout features.',
            'يتضمن التنفيذ الموثق كتالوج المنتجات والسلة وإتمام الطلب.'
          )
        }
      ],

      outcomes: bilingual(
        [
          'Responsive e-commerce experience',
          'Product catalog',
          'Cart and checkout workflows',
          'Authentication',
          'Administration features'
        ],
        [
          'تجربة تجارة إلكترونية متجاوبة',
          'كتالوج المنتجات',
          'عمليات السلة وإتمام الطلب',
          'المصادقة',
          'خصائص الإدارة'
        ]
      ),

      notSpecified: bilingual(
        [
          'Payment provider and payment methods',
          'Order processing and fulfillment details',
          'Inventory management rules',
          'Database schemas',
          'Authentication and authorization implementation',
          'API endpoint documentation',
          'Deployment URL and repository',
          'Testing and performance metrics'
        ],
        [
          'مزود الدفع ووسائل الدفع',
          'تفاصيل معالجة الطلبات وتنفيذها',
          'قواعد إدارة المخزون',
          'مخططات قاعدة البيانات',
          'تفاصيل تنفيذ المصادقة والتفويض',
          'توثيق مسارات API',
          'رابط النشر ومستودع المشروع',
          'الاختبارات ومقاييس الأداء'
        ]
      )
    },

    live: null,
    github: null,
    gallery: [Engoy]
  }
];


/* =========================================
   SKILLS
========================================= */

export const skills = [
  {
    group: 'Frontend',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Next.js',
      'Redux',
      'Responsive Design'
    ]
  },
  {
    group: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'C#',
      'ASP.NET Core',
      'REST APIs',
      'JWT',
      'RBAC'
    ]
  },
  {
    group: 'Database',
    items: [
      'MongoDB',
      'Mongoose',
      'SQL Server',
      'SQL',
      'Database Design'
    ]
  },
  {
    group: 'IT & Networking',
    items: [
      'IT Support',
      'Windows',
      'PowerShell',
      'Networking Basics',
      'LAN/WAN',
      'Ethernet',
      'IPv4 / IPv6',
      'Troubleshooting'
    ]
  },
  {
    group: 'Programming & Tools',
    items: [
      'Python',
      'Git',
      'GitHub',
      'Postman',
      'TensorFlow',
      'CNN',
      'KNN',
      'OpenCV'
    ]
  }
];


/* =========================================
   CERTIFICATES
========================================= */

export const certificates = [
  {
    id: 'depi-react',
    title:
      'Digital Egypt Pioneers Initiative (DEPI) – React Frontend Web Developer',
    titleAr:
      'مبادرة رواد مصر الرقمية (DEPI) – مطور واجهات React',
    image: one,
    issuer: 'Ministry of Communications and Information Technology (MCIT) – Egypt',
    issuerAr: 'وزارة الاتصالات وتكنولوجيا المعلومات (MCIT) – مصر',
    date: 'April 2024 – October 2024',
    dateAr: 'أبريل – أكتوبر 2024',
    field: 'Software Development – React Frontend Web Developer Track',
    fieldAr: 'تطوير البرمجيات – مسار مطور واجهات React',
    description:
      'Equipped with web development essentials (HTML, CSS, JavaScript), specialized in React applications, Git/GitHub, Node.js, and containerization concepts with Docker and Kubernetes, culminating in a React and Node.js capstone project.',
    descriptionAr:
      'تغطية أساسيات تطوير الويب (HTML وCSS وJavaScript) والتخصص في تطبيقات React وGit/GitHub وNode.js ومفاهيم الحاويات مع Docker وKubernetes، وتتويج ذلك بمشروع تخرج يجمع بين React وNode.js.',
    fullDescription:
      'Completed the React Frontend Web Developer profile under the Software Development Track of the Digital Egypt Pioneers Initiative (DEPI). The program builds comprehensive knowledge of web essentials (HTML, CSS, JavaScript), TypeScript, Bootstrap, and UX/UI principles, alongside React engineering, clean code patterns, Node.js + Express backend fundamentals, Docker/Kubernetes awareness, unit testing, and a real-world capstone project combining React and Node.js.',
    fullDescriptionAr:
      'إتمام مسار React Frontend Web Developer ضمن مسار تطوير البرمجيات في مبادرة رواد مصر الرقمية (DEPI). يبني البرنامج معرفة شاملة بأساسيات الويب (HTML وCSS وJavaScript) وTypeScript وBootstrap ومبادئ UX/UI، إلى جانب تطوير تطبيقات React وأنماط الكود وأفضل الممارسات، ومقدمة في Backend باستخدام Node.js + Express، ومفاهيم Docker وKubernetes، والاختبارات والوثائق الوظيفية، وتنفيذ مشروع تخرج يجمع بين React وNode.js.',
    curriculum: [
      'Prompt Engineering',
      'HTML5 Essentials',
      'CSS Essentials & Principles of UX/UI Design',
      'JavaScript & TypeScript',
      'Bootstrap',
      'Getting Started with Git and GitHub',
      'React, Code Style, Patterns and Best Practices',
      'Introduction to Backend: Node.js + Express',
      'Containerization Basics using Docker (with Kubernetes awareness)',
      'Functional Documentation & Unit Testing',
      'Capstone Project (React + Node.js)'
    ],
    curriculumAr: [
      'هندسة الأوامر (Prompt Engineering)',
      'أساسيات HTML5',
      'أساسيات CSS ومبادئ تصميم UX/UI',
      'البرمجة بـ JavaScript وTypeScript',
      'إطار العمل Bootstrap',
      'البدء مع Git وGitHub',
      'تطوير الواجهات بـ React وأنماط الكود وأفضل الممارسات',
      'مقدمة في تطوير الخلفية (Backend): Node.js + Express',
      'أساسيات الحاويات باستخدام Docker (مع الإلمام بمفاهيم Kubernetes)',
      'التوثيق الوظيفي واختبارات الوحدات (Unit Testing)',
      'مشروع التخرج (Capstone Project) يجمع بين React وNode.js'
    ],
    highlights: [
      'Specialized in building React web applications backed by strong HTML, CSS, and JavaScript foundations',
      'Includes Node.js + Express backend fundamentals, Git/GitHub, Docker/Kubernetes awareness, and unit testing',
      'Demonstrates end-to-end practical execution through a React and Node.js capstone project'
    ],
    highlightsAr: [
      'تخصص في بناء تطبيقات الويب بـ React مع أساس قوي في HTML وCSS وJavaScript',
      'يشمل أساسيات Backend بـ Node.js + Express وGit/GitHub ومفاهيم Docker/Kubernetes والاختبارات',
      'تطبيق عملي متكامل من خلال مشروع تخرج يجمع بين React وNode.js'
    ],
    skills: [
      'React',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'UX/UI Principles',
      'Node.js',
      'Express.js',
      'Git & GitHub',
      'Docker',
      'Kubernetes',
      'Unit Testing',
      'Prompt Engineering'
    ]
  },
  {
    id: 'depi-dotnet',
    title:
      'Digital Egypt Pioneers Initiative (DEPI) – Full Stack .NET Web Developer',
    titleAr:
      'مبادرة رواد مصر الرقمية (DEPI) – مطور Full Stack .NET',
    image: five,
    issuer: 'Ministry of Communications and Information Technology (MCIT) – Egypt',
    issuerAr: 'وزارة الاتصالات وتكنولوجيا المعلومات (MCIT) – مصر',
    date: 'June 2025 – December 2025',
    dateAr: 'يونيو 2025 – ديسمبر 2025',
    field: 'Software Development – Full Stack .NET Web Developer Track',
    fieldAr: 'تطوير البرمجيات – مسار مطور الويب المتكامل .NET',
    description:
      'Full-stack .NET training covering C#, SQL Server, HTML5/JavaScript/CSS3, .NET Core Web API, Developing .NET Core MVC Web Applications, Docker basics, unit testing, and a capstone project.',
    descriptionAr:
      'تدريب متكامل في .NET يغطي C# وSQL Server وHTML5/JavaScript/CSS3 و.NET Core Web API وتطوير تطبيقات .NET Core MVC وأساسيات Docker واختبارات الوحدات ومشروع التخرج.',
    fullDescription:
      'Completed the Full Stack .NET Web Developer profile under the Software Development Track of the Digital Egypt Pioneers Initiative (DEPI). Rooted in .NET technologies for data-driven applications, the study plan covers SQL Server programming, C#, HTML5, JavaScript, and CSS3, alongside .NET Core Web API, Developing .NET Core MVC Web Applications, Docker containerization basics, functional documentation and unit testing, and a capstone project.',
    fullDescriptionAr:
      'إتمام مسار Full Stack .NET Web Developer ضمن مسار تطوير البرمجيات في مبادرة رواد مصر الرقمية (DEPI). يرتكز البرنامج على تقنيات .NET لبناء التطبيقات المعتمدة على البيانات، ويغطي برمجة SQL Server ولغة C# وتقنيات HTML5 وJavaScript وCSS3، إلى جانب .NET Core Web API وتطوير تطبيقات .NET Core MVC وأساسيات Docker والتوثيق الوظيفي واختبارات الوحدات ومشروع التخرج.',
    curriculum: [
      'Prompt Engineering',
      'Introduction to SQL Server Programming',
      'Getting Started with Git and GitHub',
      'Programming in C#',
      'Programming in HTML5, JavaScript & CSS3',
      'Functional Documentation & Unit Testing',
      'Containerization Basics using Docker',
      '.NET Core Web API',
      'Developing .NET Core MVC Web Applications',
      'Capstone Project'
    ],
    curriculumAr: [
      'هندسة الأوامر (Prompt Engineering)',
      'مقدمة في برمجة SQL Server',
      'البدء مع Git وGitHub',
      'البرمجة بلغة C#',
      'البرمجة بـ HTML5 وJavaScript وCSS3',
      'التوثيق الوظيفي واختبارات الوحدات (Unit Testing)',
      'أساسيات الحاويات باستخدام Docker',
      'تطوير الخدمات والواجهات عبر .NET Core Web API',
      'تطوير تطبيقات الويب باستخدام .NET Core MVC',
      'مشروع التخرج (Capstone Project)'
    ],
    highlights: [
      'Strong backend foundation in C#, SQL Server, .NET Core Web API, and .NET Core MVC',
      'Balanced full-stack capability with HTML5, JavaScript, and CSS3',
      'Includes Docker basics, Git/GitHub, unit testing, and a capstone project'
    ],
    highlightsAr: [
      'أساس قوي في الخلفية والبيانات عبر C# وSQL Server و.NET Core Web API و.NET Core MVC',
      'قدرات متكاملة (Full Stack) مدعومة بـ HTML5 وJavaScript وCSS3',
      'يتضمن أساسيات Docker وGit/GitHub واختبارات الوحدات ومشروع التخرج'
    ],
    skills: [
      'C#',
      '.NET Core',
      '.NET Core Web API',
      '.NET Core MVC',
      'SQL Server',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Git & GitHub',
      'Docker',
      'Unit Testing',
      'Prompt Engineering'
    ]
  },
  {
    id: 'cisco-networking',
    title: 'Networking Basics',
    titleAr: 'أساسيات الشبكات (Networking Basics)',
    image: four,
    issuer: 'Cisco Networking Academy',
    issuerAr: 'أكاديمية سيسكو للشبكات (Cisco Networking Academy)',
    date: 'November 30, 2023',
    dateAr: '30 نوفمبر 2023',
    field: 'Computer Networking Fundamentals',
    fieldAr: 'أساسيات شبكات الحاسب',
    description:
      'Network communication, network types and components, standards and protocols, Ethernet, IPv4/IPv6, router connectivity, and troubleshooting.',
    descriptionAr:
      'مفاهيم الاتصال وأنواع ومكونات الشبكات والمعايير والبروتوكولات وEthernet وعناوين IPv4/IPv6 واتصال أجهزة التوجيه واستكشاف أعطال الاتصال.',
    fullDescription:
      'Completed the Networking Basics course through Cisco Networking Academy, covering how networks transmit data, LAN/WAN concepts, Ethernet operations, IPv4 and IPv6 addressing, connecting end devices and routers, and systematic network troubleshooting.',
    fullDescriptionAr:
      'إتمام دورة أساسيات الشبكات (Networking Basics) من أكاديمية سيسكو للشبكات، وتغطية كيفية نقل البيانات عبر الشبكات، ومفاهيم LAN/WAN، وعمل Ethernet، وعنونة IPv4 وIPv6، وتوصيل الأجهزة وأجهزة التوجيه، ومنهجية استكشاف الأعطال.',
    curriculum: [
      'Network Communication, Media, Topologies & LAN/WAN Types',
      'Networking Standards, Protocols & Network Devices',
      'Ethernet Switching & IPv4 / IPv6 Addressing',
      'Connecting End Devices & Routers to the Network',
      'Network Testing, Verification & Troubleshooting'
    ],
    curriculumAr: [
      'مبادئ الاتصال، وسائط النقل، الطوبولوجيا، وأنواع الشبكات LAN/WAN',
      'المعايير والبروتوكولات الشبكية ومكونات وأجهزة الشبكة',
      'التبديل عبر Ethernet وأساسيات عنونة IPv4 وIPv6',
      'توصيل الأجهزة الطرفية وأجهزة التوجيه (Routers) بالشبكة',
      'اختبار الشبكة، التحقق من الاتصال، واستكشاف الأعطال وإصلاحها'
    ],
    highlights: [
      'Earned through Cisco Networking Academy',
      'Builds foundational networking and connectivity troubleshooting skills',
      'Supports web application deployment, server communication, and IT awareness'
    ],
    highlightsAr: [
      'صادرة عن أكاديمية سيسكو للشبكات (Cisco Networking Academy)',
      'تؤسس لفهم بنية الشبكات وتشخيص مشكلات الاتصال الأساسية',
      'تدعم فهم نشر التطبيقات والاتصال بالخوادم والبيئات الشبكية'
    ],
    skills: [
      'Networking Basics',
      'LAN/WAN',
      'Ethernet',
      'IPv4 / IPv6',
      'Router Connectivity',
      'Troubleshooting'
    ]
  }
];