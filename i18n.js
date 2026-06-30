// Internationalization (i18n) System
const i18n = {
    currentLang: 'en',
    
    translations: {
        en: {
            meta: {
                title: "Aseel Alshamia | Flutter & Full Stack Developer",
                description: "Portfolio of Aseel Alshamia, a Flutter & Full Stack Developer specializing in mobile apps, web development, and UI/UX design."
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
                subtitle: "I'm Aseel Alshamia, a passionate Flutter & Full Stack Developer specializing in mobile applications and modern web development with a strong focus on clean UI and great user experience.",
                explore: "EXPLORE",
                projects: "PROJECTS",
                yearsExperience: "YEARS OF EXPERIENCE",
                completedProjects: "COMPLETED PROJECTS"
            },
            about: {
                eyebrow: "01  ABOUT ME",
                title: "ASEEL ALSHAMIA",
                subtitle: "Flutter & Full Stack Developer",
                paragraph1: "I am a passionate software developer specializing in Flutter and modern web development. I have experience building mobile applications and responsive websites with a strong focus on clean UI and great user experience.",
                paragraph2: "I enjoy creating scalable applications, integrating Firebase services, and working with REST APIs while continuously learning new technologies.",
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
                    description: "Flutter · Dart · State Management (Provider, Bloc) · Kotlin · Responsive Design · UI/UX Design · Problem Solving · Teamwork"
                },
                backend: {
                    title: "BACKEND & CLOUD",
                    description: "Firebase (Authentication, Firestore, Storage, FCM) · REST API Integration · HTML5 · CSS3 · JavaScript · Responsive Web Development"
                },
                tools: {
                    title: "TOOLS & WORKFLOW",
                    description: "Visual Studio Code · Android Studio · Firebase Console · Postman · Cursor AI · GitHub Copilot · Figma · Git & GitHub"
                }
            },
            projects: {
                eyebrow: "03  FEATURED PROJECTS",
                title: "MY WORK",
                description: "A selection of projects I've built, showcasing my skills in Flutter mobile development, Firebase integration, and responsive web development.",
                foodApp: {
                    tab: "MOBILE APP",
                    title: "Restaurant Mobile Application",
                    subtitle: "Modern restaurant app with Firebase",
                    description: "Developed a modern restaurant application using Flutter and Firebase with food categories, authentication, responsive design, and a user-friendly interface.",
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
                    title: "University Student Application",
                    subtitle: "Academic task management app",
                    description: "A mobile application that helps students manage academic tasks and daily activities.",
                    role: "ROLE",
                    roleValue: "Mobile Developer",
                    platform: "PLATFORM",
                    platformValue: "Android · iOS",
                    stack: "STACK",
                    stackValue: "Flutter · Firebase",
                    cta: "VIEW CODE"
                },
                dashboard: {
                    tab: "WEB APP",
                    title: "Portfolio Website",
                    subtitle: "Responsive personal portfolio",
                    description: "A responsive personal portfolio website showcasing my projects, skills, and experience.",
                    role: "ROLE",
                    roleValue: "Full Stack Developer",
                    platform: "PLATFORM",
                    platformValue: "Web",
                    stack: "STACK",
                    stackValue: "HTML · CSS · JavaScript",
                    cta: "VIEW DETAILS"
                }
            },
            contact: {
                eyebrow: "04  CONTACT",
                title: "LET'S WORK TOGETHER",
                subtitle: "Available for freelance and remote work. Have a project in mind? I'd love to hear about it. Send me a message and I'll respond as soon as possible.",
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
                    phone: "Phone",
                    location: "Location"
                }
            },
            footer: {
                copyright: "© {year} Aseel Alshamia",
                builtWith: "Built with Flutter & web technologies."
            }
        },
        ar: {
            meta: {
                title: "أسيل الشامية | مطورة Flutter و Full Stack",
                description: "معرض أعمال أسيل الشامية، مطورة Flutter و Full Stack متخصصة في تطبيقات الجوال وتطوير الويب وتصميم واجهات المستخدم."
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
                title: "مطورة",
                subtitle: "أنا أسيل الشامية، مطورة Flutter و Full Stack شغوفة بتطوير تطبيقات الجوال والويب الحديثة مع تركيز قوي على واجهات المستخدم النظيفة وتجربة مستخدم رائعة.",
                explore: "استكشف",
                projects: "المشاريع",
                yearsExperience: "سنوات من الخبرة",
                completedProjects: "مشروع مكتمل"
            },
            about: {
                eyebrow: "01  عني",
                title: "أسيل الشامية",
                subtitle: "مطورة Flutter و Full Stack",
                paragraph1: "أنا مطورة برمجيات شغوفة متخصصة في Flutter وتطوير الويب الحديث. لدي خبرة في بناء تطبيقات الجوال ومواقع الويب المتجاوبة مع تركيز قوي على واجهات المستخدم النظيفة وتجربة مستخدم رائعة.",
                paragraph2: "أستمتع بإنشاء تطبيقات قابلة للتوسع، وتكامل خدمات Firebase، والعمل مع REST APIs مع التعلم المستمر للتقنيات الجديدة.",
                quickInfo: "معلومات سريعة",
                location: "الموقع",
                languages: "اللغات",
                focus: "التركيز",
                availableFor: "متاحة لـ"
            },
            skills: {
                eyebrow: "02  المهارات",
                title: "التقنيات",
                mobile: {
                    title: "الجوال والواجهة الأمامية",
                    description: "Flutter · Dart · إدارة الحالة (Provider, Bloc) · Kotlin · التصميم المتجاوب · تصميم UI/UX · حل المشكلات · العمل الجماعي"
                },
                backend: {
                    title: "الخلفية والسحابة",
                    description: "Firebase (المصادقة، Firestore، التخزين، FCM) · تكامل REST API · HTML5 · CSS3 · JavaScript · تطوير الويب المتجاوب"
                },
                tools: {
                    title: "الأدوات وسير العمل",
                    description: "Visual Studio Code · Android Studio · Firebase Console · Postman · Cursor AI · GitHub Copilot · Figma · Git & GitHub"
                }
            },
            projects: {
                eyebrow: "03  المشاريع المميزة",
                title: "أعمالي",
                description: "مجموعة من المشاريع التي قمت ببنائها، تعرض مهاراتي في تطوير Flutter للجوال، تكامل Firebase، وتطوير الويب المتجاوب.",
                foodApp: {
                    tab: "تطبيق جوال",
                    title: "تطبيق مطعم للجوال",
                    subtitle: "تطبيق مطعم حديث مع Firebase",
                    description: "طورت تطبيق مطعم حديث باستخدام Flutter و Firebase مع فئات الطعام، المصادقة، التصميم المتجاوب، وواجهة سهلة الاستخدام.",
                    role: "الدور",
                    roleValue: "مطورة Full-Stack",
                    platform: "المنصة",
                    platformValue: "Android · iOS",
                    stack: "التقنيات",
                    stackValue: "Flutter · Firebase · REST APIs",
                    cta: "عرض التفاصيل"
                },
                studentApp: {
                    tab: "تطبيق جوال",
                    title: "تطبيق الطالب الجامعي",
                    subtitle: "تطبيق إدارة المهام الأكاديمية",
                    description: "تطبيق جوال يساعد الطلاب على إدارة المهام الأكاديمية والأنشطة اليومية.",
                    role: "الدور",
                    roleValue: "مطورة جوال",
                    platform: "المنصة",
                    platformValue: "Android · iOS",
                    stack: "التقنيات",
                    stackValue: "Flutter · Firebase",
                    cta: "عرض الكود"
                },
                dashboard: {
                    tab: "تطبيق ويب",
                    title: "موقع Portfolio",
                    subtitle: "معرض أعمال شخصي متجاوب",
                    description: "موقع portfolio شخصي متجاوب يعرض مشاريعي ومهاراتي وخبراتي.",
                    role: "الدور",
                    roleValue: "مطورة Full Stack",
                    platform: "المنصة",
                    platformValue: "الويب",
                    stack: "التقنيات",
                    stackValue: "HTML · CSS · JavaScript",
                    cta: "عرض التفاصيل"
                }
            },
            contact: {
                eyebrow: "04  اتصل",
                title: "دعنا نعمل معاً",
                subtitle: "متاحة للعمل الحر والعمل عن بُعد. لديك مشروع في ذهنك؟ أحب أن أسمع عنه. أرسلي لي رسالة وسأرد في أقرب وقت ممكن.",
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
                    phone: "الهاتف",
                    location: "الموقع"
                }
            },
            footer: {
                copyright: "© {year} أسيل الشامية",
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

