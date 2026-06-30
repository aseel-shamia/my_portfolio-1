// Internationalization (i18n) System
const i18n = {
    currentLang: 'en',
    
    translations: {
        en: {
            meta: {
                title: "Mohammed Abdo | Flutter & Web Developer",
                description: "Portfolio of Mohammed Abdo, a Flutter and Web developer specializing in mobile apps, web applications, and UI/UX design."
            },
            nav: {
                home: "HOME",
                about: "ABOUT",
                projects: "PROJECTS",
                skills: "SKILLS",
                contact: "CONTACT"
            },
            hero: {
                eyebrow: "SO, YOU WANT TO WORK WITH",
                title: "A DEVELOPER",
                subtitle: "I'm Mohammed Abdo, a Flutter & Web developer passionate about crafting beautiful, performant mobile and web applications. Let's build something amazing together.",
                explore: "EXPLORE",
                projects: "PROJECTS",
                yearsExperience: "YEARS OF EXPERIENCE",
                completedProjects: "COMPLETED PROJECTS"
            },
            about: {
                eyebrow: "01  ABOUT ME",
                title: "MOHAMMED ABDO",
                subtitle: "Flutter & Web Developer",
                paragraph1: "I'm a software developer with a passion for creating elegant solutions to complex problems. With expertise in Flutter, Dart, and modern web technologies, I build cross-platform mobile applications and responsive web experiences that users love.",
                paragraph2: "My approach combines clean architecture, attention to detail, and a focus on user experience. I specialize in state management, Firebase integration, REST API development, and creating intuitive interfaces that work seamlessly across devices.",
                quickInfo: "QUICK INFO",
                location: "Location",
                languages: "Languages",
                focus: "Focus",
                availableFor: "Available For"
            },
            skills: {
                eyebrow: "02  SKILLS",
                title: "TECH STACK",
                mobile: {
                    title: "MOBILE & FRONTEND",
                    description: "Flutter · Dart · State Management (Riverpod, Bloc, Provider) · Responsive Design · Custom Animations · Material & Cupertino Design"
                },
                backend: {
                    title: "BACKEND & CLOUD",
                    description: "Firebase (Auth, Firestore, Storage, Cloud Functions, FCM) · REST APIs · Node.js basics · Authentication & Authorization · Real-time Data"
                },
                tools: {
                    title: "TOOLS & WORKFLOW",
                    description: "Git & GitHub · Figma to Code · Cursor AI · Postman · Clean Architecture · Localization (i18n) · Testing & Debugging"
                }
            },
            projects: {
                eyebrow: "03  FEATURED PROJECTS",
                title: "MY WORK",
                description: "A selection of projects I've built, showcasing my skills in Flutter development, web applications, and full-stack solutions.",
                foodApp: {
                    tab: "MOBILE APP",
                    title: "Food Delivery App",
                    subtitle: "Multi-language food ordering platform",
                    description: "A comprehensive Flutter application for food delivery with multi-language support (Arabic & English), dark/light themes, real-time order tracking, and Firebase backend integration. Features include user authentication, cart management, payment processing, and order history.",
                    role: "ROLE",
                    roleValue: "Full-Stack Developer",
                    platform: "PLATFORM",
                    platformValue: "Android · iOS",
                    stack: "STACK",
                    stackValue: "Flutter · Firebase · REST APIs",
                    cta: "VIEW DETAILS"
                },
                studentApp: {
                    tab: "MOBILE APP",
                    title: "University Student Assistant",
                    subtitle: "Academic management & helper app",
                    description: "A Flutter mobile application designed to help university students manage their academic life. Features include class schedules, assignment tracking, grade calculator, campus map, and notifications. Built with clean architecture and state management using Riverpod.",
                    role: "ROLE",
                    roleValue: "Mobile Developer",
                    platform: "PLATFORM",
                    platformValue: "Android · iOS",
                    stack: "STACK",
                    stackValue: "Flutter · Riverpod · Firebase",
                    cta: "VIEW CODE"
                },
                dashboard: {
                    tab: "WEB APP",
                    title: "Admin Dashboard",
                    subtitle: "Analytics & management panel",
                    description: "A Flutter web dashboard for managing products, orders, and users. Includes data visualization with charts, advanced filtering, pagination, role-based access control, and real-time updates. Built with Flutter Web and Firebase backend.",
                    role: "ROLE",
                    roleValue: "Full-Stack Developer",
                    platform: "PLATFORM",
                    platformValue: "Web",
                    stack: "STACK",
                    stackValue: "Flutter Web · Firebase",
                    cta: "VIEW ON GITHUB"
                }
            },
            contact: {
                eyebrow: "04  CONTACT",
                title: "LET'S WORK TOGETHER",
                subtitle: "Have a project in mind? I'd love to hear about it. Send me a message and I'll respond as soon as possible.",
                form: {
                    name: "Your Name",
                    namePlaceholder: "Enter your name",
                    email: "Email",
                    emailPlaceholder: "your.email@example.com",
                    projectType: "Project Type",
                    projectTypePlaceholder: "Select a project type",
                    projectTypes: {
                        mobile: "Mobile App",
                        web: "Web App",
                        landing: "Landing Page",
                        ui: "UI Implementation",
                        other: "Other"
                    },
                    message: "Message",
                    messagePlaceholder: "Tell me about your project...",
                    submit: "SEND MESSAGE",
                    success: "Thank you! Your message has been sent. I'll get back to you soon.",
                    error: "Please fill in all required fields correctly."
                },
                info: {
                    email: "Email",
                    github: "GitHub",
                    linkedin: "LinkedIn"
                }
            },
            footer: {
                copyright: "© {year} Mohammed Abdo",
                builtWith: "Built with Flutter & web technologies."
            }
        },
        ar: {
            meta: {
                title: "محمد عبده | مطور Flutter و Web",
                description: "معرض أعمال محمد عبده، مطور Flutter و Web متخصص في تطبيقات الهاتف المحمول وتطبيقات الويب وتصميم واجهات المستخدم."
            },
            nav: {
                home: "الرئيسية",
                about: "عني",
                projects: "المشاريع",
                skills: "المهارات",
                contact: "اتصل"
            },
            hero: {
                eyebrow: "هل تريد العمل مع",
                title: "مطور",
                subtitle: "أنا محمد عبده، مطور Flutter و Web شغوف بإنشاء تطبيقات جوال وويب جميلة وعالية الأداء. دعنا نبني شيئاً رائعاً معاً.",
                explore: "استكشف",
                projects: "المشاريع",
                yearsExperience: "سنوات من الخبرة",
                completedProjects: "مشروع مكتمل"
            },
            about: {
                eyebrow: "01  عني",
                title: "محمد عبده",
                subtitle: "مطور Flutter و Web",
                paragraph1: "أنا مطور برمجيات شغوف بإنشاء حلول أنيقة للمشاكل المعقدة. مع خبرة في Flutter و Dart وتقنيات الويب الحديثة، أبني تطبيقات جوال متعددة المنصات وتجارب ويب متجاوبة يحبها المستخدمون.",
                paragraph2: "نهجي يجمع بين البنية النظيفة والاهتمام بالتفاصيل والتركيز على تجربة المستخدم. أتخصص في إدارة الحالة، تكامل Firebase، تطوير REST APIs، وإنشاء واجهات بديهية تعمل بسلاسة عبر الأجهزة.",
                quickInfo: "معلومات سريعة",
                location: "الموقع",
                languages: "اللغات",
                focus: "التركيز",
                availableFor: "متاح لـ"
            },
            skills: {
                eyebrow: "02  المهارات",
                title: "التقنيات",
                mobile: {
                    title: "الجوال والواجهة الأمامية",
                    description: "Flutter · Dart · إدارة الحالة (Riverpod, Bloc, Provider) · التصميم المتجاوب · الرسوم المتحركة المخصصة · Material & Cupertino Design"
                },
                backend: {
                    title: "الخلفية والسحابة",
                    description: "Firebase (Auth, Firestore, Storage, Cloud Functions, FCM) · REST APIs · أساسيات Node.js · المصادقة والتفويض · البيانات الفورية"
                },
                tools: {
                    title: "الأدوات وسير العمل",
                    description: "Git & GitHub · Figma إلى الكود · Cursor AI · Postman · البنية النظيفة · التوطين (i18n) · الاختبار والتصحيح"
                }
            },
            projects: {
                eyebrow: "03  المشاريع المميزة",
                title: "أعمالي",
                description: "مجموعة من المشاريع التي قمت ببنائها، تعرض مهاراتي في تطوير Flutter وتطبيقات الويب والحلول الكاملة.",
                foodApp: {
                    tab: "تطبيق جوال",
                    title: "تطبيق توصيل الطعام",
                    subtitle: "منصة طلب طعام متعددة اللغات",
                    description: "تطبيق Flutter شامل لتوصيل الطعام مع دعم متعدد اللغات (العربية والإنجليزية)، ثيمات داكنة/فاتحة، تتبع الطلبات الفوري، وتكامل Firebase. يتضمن المصادقة، إدارة السلة، معالجة الدفع، وسجل الطلبات.",
                    role: "الدور",
                    roleValue: "مطور Full-Stack",
                    platform: "المنصة",
                    platformValue: "Android · iOS",
                    stack: "التقنيات",
                    stackValue: "Flutter · Firebase · REST APIs",
                    cta: "عرض التفاصيل"
                },
                studentApp: {
                    tab: "تطبيق جوال",
                    title: "مساعد الطالب الجامعي",
                    subtitle: "تطبيق إدارة أكاديمية",
                    description: "تطبيق Flutter مصمم لمساعدة طلاب الجامعة في إدارة حياتهم الأكاديمية. يتضمن جداول الحصص، تتبع الواجبات، حاسبة الدرجات، خريطة الحرم الجامعي، والإشعارات. مبني ببنية نظيفة وإدارة حالة باستخدام Riverpod.",
                    role: "الدور",
                    roleValue: "مطور جوال",
                    platform: "المنصة",
                    platformValue: "Android · iOS",
                    stack: "التقنيات",
                    stackValue: "Flutter · Riverpod · Firebase",
                    cta: "عرض الكود"
                },
                dashboard: {
                    tab: "تطبيق ويب",
                    title: "لوحة تحكم الإدارة",
                    subtitle: "لوحة تحليلات وإدارة",
                    description: "لوحة تحكم Flutter Web لإدارة المنتجات والطلبات والمستخدمين. تتضمن تصور البيانات بالمخططات، فلترة متقدمة، ترقيم الصفحات، التحكم بالوصول حسب الدور، والتحديثات الفورية. مبني بـ Flutter Web و Firebase.",
                    role: "الدور",
                    roleValue: "مطور Full-Stack",
                    platform: "المنصة",
                    platformValue: "الويب",
                    stack: "التقنيات",
                    stackValue: "Flutter Web · Firebase",
                    cta: "عرض على GitHub"
                }
            },
            contact: {
                eyebrow: "04  اتصل",
                title: "دعنا نعمل معاً",
                subtitle: "لديك مشروع في ذهنك؟ أحب أن أسمع عنه. أرسل لي رسالة وسأرد في أقرب وقت ممكن.",
                form: {
                    name: "اسمك",
                    namePlaceholder: "أدخل اسمك",
                    email: "البريد الإلكتروني",
                    emailPlaceholder: "your.email@example.com",
                    projectType: "نوع المشروع",
                    projectTypePlaceholder: "اختر نوع المشروع",
                    projectTypes: {
                        mobile: "تطبيق جوال",
                        web: "تطبيق ويب",
                        landing: "صفحة هبوط",
                        ui: "تنفيذ واجهة",
                        other: "أخرى"
                    },
                    message: "الرسالة",
                    messagePlaceholder: "أخبرني عن مشروعك...",
                    submit: "إرسال الرسالة",
                    success: "شكراً! تم إرسال رسالتك. سأعود إليك قريباً.",
                    error: "يرجى ملء جميع الحقول المطلوبة بشكل صحيح."
                },
                info: {
                    email: "البريد الإلكتروني",
                    github: "GitHub",
                    linkedin: "LinkedIn"
                }
            },
            footer: {
                copyright: "© {year} محمد عبده",
                builtWith: "مبني بـ Flutter وتقنيات الويب."
            }
        }
    },
    
    // Get translation for a key path (e.g., 'hero.title')
    t(key) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];
        
        for (const k of keys) {
            if (value && typeof value === 'object') {
                value = value[k];
            } else {
                return key; // Return key if translation not found
            }
        }
        
        return value || key;
    },
    
    // Set language and update UI
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('portfolio-lang', lang);
            this.updatePage();
        }
    },
    
    // Update all text content on the page
    updatePage() {
        // Update HTML lang and dir attributes
        document.documentElement.lang = this.currentLang;
        document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
        
        // Update meta tags
        document.title = this.t('meta.title');
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.content = this.t('meta.description');
        }
        
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);
            
            // Handle placeholders like {year}
            const finalText = translation.replace(/{year}/g, new Date().getFullYear());
            
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                // Don't update placeholder here if it has data-i18n-placeholder
                if (!el.hasAttribute('data-i18n-placeholder')) {
                    el.placeholder = finalText;
                } else {
                    el.value = finalText;
                }
            } else if (el.tagName === 'OPTION') {
                el.textContent = finalText;
            } else {
                el.textContent = finalText;
            }
        });
        
        // Update placeholders for inputs with data-i18n-placeholder
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            el.placeholder = this.t(key);
        });
        
        // Update language switcher
        const langSwitcher = document.getElementById('langSwitcher');
        if (langSwitcher) {
            langSwitcher.setAttribute('data-lang', this.currentLang);
            const enBtn = langSwitcher.querySelector('.lang-btn[data-lang="en"]');
            const arBtn = langSwitcher.querySelector('.lang-btn[data-lang="ar"]');
            if (enBtn) enBtn.classList.toggle('active', this.currentLang === 'en');
            if (arBtn) arBtn.classList.toggle('active', this.currentLang === 'ar');
        }
    },
    
    // Initialize i18n system
    init() {
        // Load saved language or default to 'en'
        const savedLang = localStorage.getItem('portfolio-lang') || 'en';
        this.setLanguage(savedLang);
    }
};

