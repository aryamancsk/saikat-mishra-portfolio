// JavaScript for Saikat Mishra Portfolio Website

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    // Check saved preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
        updateThemeIcon(true);
    } else {
        document.documentElement.classList.remove('dark');
        updateThemeIcon(false);
    }
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcon(isDark);
        });
    }
    
    function updateThemeIcon(isDark) {
        if (!themeIcon) return;
        if (isDark) {
            themeIcon.setAttribute('data-lucide', 'sun');
            themeIcon.classList.remove('text-slate-700');
            themeIcon.classList.add('text-amber-400');
        } else {
            themeIcon.setAttribute('data-lucide', 'moon');
            themeIcon.classList.remove('text-amber-400');
            themeIcon.classList.add('text-slate-700');
        }
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
            } else {
                mobileMenu.classList.add('hidden');
            }
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // 3. Certificate Modal Data & Handler
    const certificateData = {
        'business-analysis': {
            title: 'Business Analysis & Process Management',
            issuer: 'Coursera Project Network',
            instructor: 'Mahi Ismail (Researcher & Assistant Lecturer)',
            date: 'September 26, 2026',
            verifyUrl: 'https://coursera.org/verify/U62C0FSMCMNT',
            verifyCode: 'U62C0FSMCMNT',
            pdfPath: 'assets/docs/cert-business-analysis.pdf',
            skills: ['Process Mapping', 'Business Analytics', 'Workflow Optimization', 'Operational Gap Analysis', 'Process Engineering'],
            desc: 'Authorized project-based certification demonstrating mastery in analyzing enterprise workflows, pinpointing procedural bottlenecks, designing standard operating procedures (SOPs), and translating business requirements into actionable operational improvements.'
        },
        'supply-chain': {
            title: 'Supply Chain Logistics',
            issuer: 'Rutgers, The State University of New Jersey (via Coursera)',
            instructor: 'Rudolf Leuschner, Ph.D. (Associate Professor, Dept. of Supply Chain Management)',
            date: 'April 14, 2026',
            verifyUrl: 'https://coursera.org/verify/HHWCCHNVR4FE',
            verifyCode: 'HHWCCHNVR4FE',
            pdfPath: 'assets/docs/cert-supply-chain.pdf',
            skills: ['Logistics Management', 'Inventory Control', 'Warehouse Operations', 'Supplier Coordination', 'Transportation Planning'],
            desc: 'In-depth university-accredited credential from Rutgers Business School covering core logistic channels, warehouse distribution dynamics, inventory optimization models, lead-time control, and integrated supply network management.'
        },
        'excel-advanced': {
            title: 'Microsoft Excel - Excel from Beginner to Advanced',
            issuer: 'Udemy',
            instructor: 'Kyle Pew (Office Newb, 2M+ Students)',
            date: 'August 17, 2026',
            verifyUrl: 'https://ude.my/UC-f39241e0-713e-4360-affa-efc89e161f3f',
            verifyCode: 'UC-f39241e0-713e-4360-affa-efc89e161f3f',
            pdfPath: 'assets/docs/cert-excel-advanced.pdf',
            skills: ['Advanced Formulas (VLOOKUP, INDEX/MATCH)', 'Pivot Tables & Charts', 'Financial Modeling', 'Data Visualization', 'Spreadsheet Automation'],
            desc: 'Comprehensive 22.5 hours professional mastery covering advanced data analysis, dynamic spreadsheet functions, business dashboard creation, audit workflows, and automated financial tracking.'
        }
    };

    const certModal = document.getElementById('cert-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    window.openCertModal = function(certId) {
        const data = certificateData[certId];
        if (!data || !certModal) return;

        document.getElementById('modal-title').textContent = data.title;
        document.getElementById('modal-issuer').textContent = data.issuer;
        document.getElementById('modal-instructor').textContent = data.instructor;
        document.getElementById('modal-date').textContent = data.date;
        document.getElementById('modal-desc').textContent = data.desc;
        
        const verifyBtn = document.getElementById('modal-verify-link');
        verifyBtn.href = data.verifyUrl;
        
        const pdfBtn = document.getElementById('modal-pdf-link');
        pdfBtn.href = data.pdfPath;

        const skillsContainer = document.getElementById('modal-skills');
        skillsContainer.innerHTML = '';
        data.skills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'px-2.5 py-1 text-xs font-medium rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300';
            span.textContent = skill;
            skillsContainer.appendChild(span);
        });

        certModal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        if (window.lucide) window.lucide.createIcons();
    };

    function closeCertModal() {
        if (!certModal) return;
        certModal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCertModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeCertModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal && !certModal.classList.contains('hidden')) {
            closeCertModal();
        }
    });

    // 4. Interactive Skills / Focus Filter Tabs
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterCards = document.querySelectorAll('.filter-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-teal-600', 'text-white');
                b.classList.add('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');
            });
            btn.classList.add('bg-teal-600', 'text-white');
            btn.classList.remove('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');

            const category = btn.getAttribute('data-filter');
            filterCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category').includes(category)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 5. Contact Form Handler (Simulated submission with copy and WhatsApp integration)
    const contactForm = document.getElementById('contact-form');
    const formSuccessAlert = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('sender-name')?.value || 'Guest';
            const email = document.getElementById('sender-email')?.value || '';
            const subject = document.getElementById('sender-subject')?.value || 'Inquiry';
            const message = document.getElementById('sender-message')?.value || '';

            // Construct mailto backup & WhatsApp prefill
            const waText = encodeURIComponent(`Hi Saikat, my name is ${name} (${email}). Regarding "${subject}": ${message}`);
            const waUrl = `https://wa.me/917406979016?text=${waText}`;

            // Show success toast
            if (formSuccessAlert) {
                formSuccessAlert.classList.remove('hidden');
                formSuccessAlert.innerHTML = `
                    <div class="flex items-start gap-3">
                        <i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0"></i>
                        <div>
                            <p class="font-semibold text-emerald-800 dark:text-emerald-300">Message Prepared!</p>
                            <p class="text-xs text-emerald-700 dark:text-emerald-400 mt-1">Thank you ${name}. You can also send this message directly via WhatsApp right now:</p>
                            <div class="mt-2.5 flex items-center gap-3">
                                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition-colors">
                                    <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> Send via WhatsApp
                                </a>
                                <a href="mailto:saikatmishra9900@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(name + ' (' + email + ') wrote:\n\n' + message)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors">
                                    <i data-lucide="mail" class="w-3.5 h-3.5"></i> Open in Email
                                </a>
                            </div>
                        </div>
                    </div>
                `;
                if (window.lucide) window.lucide.createIcons();
            }

            contactForm.reset();
        });
    }

    // 6. Copy to Clipboard for email & phone
    window.copyToClipboard = function(text, elementId) {
        navigator.clipboard.writeText(text).then(() => {
            const el = document.getElementById(elementId);
            if (el) {
                const originalText = el.innerHTML;
                el.innerHTML = '<i data-lucide="check" class="w-4 h-4 text-emerald-500 inline mr-1"></i> Copied!';
                if (window.lucide) window.lucide.createIcons();
                setTimeout(() => {
                    el.innerHTML = originalText;
                    if (window.lucide) window.lucide.createIcons();
                }, 2000);
            }
        });
    };

    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
