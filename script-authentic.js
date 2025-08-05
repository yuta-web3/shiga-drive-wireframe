// ========================================
// Authentic Interactive Script - 滋賀ドライブ旅
// 既存デザイン準拠・親しみやすいインタラクション
// ========================================

class AuthenticInteractions {
    constructor() {
        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeAll());
        } else {
            this.initializeAll();
        }
    }

    initializeAll() {
        this.initScrollAnimations();
        this.initBookInteractions();
        this.initServiceCircles();
        this.initFAQAccordion();
        this.initCategoryChecklist();
        this.initMapSpots();
        this.initFlowSteps();
        this.addGentleInteractions();
        
        console.log('🎨 Authentic interactions initialized');
    }

    // ========================================
    // スクロールアニメーション（穏やか）
    // ========================================
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -80px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // 段階的アニメーション
                    if (entry.target.classList.contains('flow-container')) {
                        this.animateFlowSteps();
                    }
                    
                    if (entry.target.classList.contains('circles-container')) {
                        this.animateServiceCircles();
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // 対象要素を監視
        document.querySelectorAll('.fade-in-up, .scale-in, .flow-container, .circles-container').forEach(el => {
            observer.observe(el);
        });
    }

    animateFlowSteps() {
        const steps = document.querySelectorAll('.flow-step');
        steps.forEach((step, index) => {
            setTimeout(() => {
                step.classList.add('visible');
                step.style.transform = 'translateY(0) rotate(0deg)';
                step.style.opacity = '1';
            }, index * 300);
        });
    }

    animateServiceCircles() {
        const circles = document.querySelectorAll('.service-circle');
        circles.forEach((circle, index) => {
            setTimeout(() => {
                circle.classList.add('visible');
                circle.style.transform = 'translateY(0) scale(1)';
                circle.style.opacity = '1';
            }, index * 250);
        });
    }

    // ========================================
    // 本のインタラクション
    // ========================================
    initBookInteractions() {
        const bookWrapper = document.querySelector('.book-wrapper');
        const leftPage = document.querySelector('.book-page.left');
        const rightPage = document.querySelector('.book-page.right');

        if (!bookWrapper) return;

        // 本全体のホバー効果
        bookWrapper.addEventListener('mouseenter', () => {
            bookWrapper.style.transform = 'perspective(1000px) rotateX(2deg) scale(1.02)';
            bookWrapper.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.2)';
        });

        bookWrapper.addEventListener('mouseleave', () => {
            bookWrapper.style.transform = 'perspective(1000px) rotateX(5deg) scale(1)';
            bookWrapper.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.15)';
        });

        // ページめくりっぽい効果
        if (leftPage) {
            leftPage.addEventListener('mouseenter', () => {
                leftPage.style.transform = 'rotateY(-2deg)';
                leftPage.style.boxShadow = 'inset -5px 0 10px rgba(0, 0, 0, 0.1)';
            });

            leftPage.addEventListener('mouseleave', () => {
                leftPage.style.transform = 'rotateY(0deg)';
                leftPage.style.boxShadow = 'none';
            });
        }

        if (rightPage) {
            rightPage.addEventListener('mouseenter', () => {
                rightPage.style.transform = 'rotateY(2deg)';
                rightPage.style.boxShadow = 'inset 5px 0 10px rgba(0, 0, 0, 0.1)';
            });

            rightPage.addEventListener('mouseleave', () => {
                rightPage.style.transform = 'rotateY(0deg)';
                rightPage.style.boxShadow = 'none';
            });
        }
    }

    // ========================================
    // カテゴリーチェックリスト
    // ========================================
    initCategoryChecklist() {
        const categoryItems = document.querySelectorAll('.category-item');

        categoryItems.forEach(item => {
            const checkbox = item.querySelector('.category-checkbox');
            
            item.addEventListener('click', () => {
                const isChecked = checkbox.classList.contains('checked');
                
                if (isChecked) {
                    checkbox.classList.remove('checked');
                    checkbox.textContent = '';
                    item.style.background = 'transparent';
                } else {
                    checkbox.classList.add('checked');
                    checkbox.textContent = '✓';
                    item.style.background = 'rgba(74, 144, 199, 0.08)';
                    
                    // 軽やかなアニメーション
                    checkbox.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        checkbox.style.transform = 'scale(1)';
                    }, 200);
                }
            });

            // ホバー効果
            item.addEventListener('mouseenter', () => {
                if (!checkbox.classList.contains('checked')) {
                    item.style.background = 'rgba(74, 144, 199, 0.05)';
                }
                item.style.transform = 'translateX(8px)';
            });

            item.addEventListener('mouseleave', () => {
                if (!checkbox.classList.contains('checked')) {
                    item.style.background = 'transparent';
                }
                item.style.transform = 'translateX(0)';
            });
        });
    }

    // ========================================
    // 地図スポット
    // ========================================
    initMapSpots() {
        const mapSpots = document.querySelectorAll('.map-spot');
        
        mapSpots.forEach(spot => {
            spot.addEventListener('mouseenter', () => {
                spot.style.transform = 'scale(1.8)';
                spot.style.background = 'var(--sketch-orange)';
                spot.style.zIndex = '10';
                
                // ツールチップ風表示
                const title = spot.getAttribute('title');
                if (title) {
                    this.showSpotTooltip(spot, title);
                }
            });

            spot.addEventListener('mouseleave', () => {
                spot.style.transform = 'scale(1)';
                spot.style.background = 'var(--accent-orange)';
                spot.style.zIndex = '1';
                this.hideSpotTooltip();
            });

            spot.addEventListener('click', () => {
                // クリック時のリップル効果
                this.createMapRipple(spot);
            });
        });
    }

    showSpotTooltip(spot, text) {
        let tooltip = document.getElementById('map-tooltip');
        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.id = 'map-tooltip';
            tooltip.style.cssText = `
                position: absolute;
                background: var(--text-dark);
                color: var(--paper-white);
                padding: 0.5rem 1rem;
                border-radius: 6px;
                font-size: 0.8rem;
                z-index: 100;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            document.body.appendChild(tooltip);
        }
        
        tooltip.textContent = text;
        const rect = spot.getBoundingClientRect();
        tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        tooltip.style.opacity = '1';
    }

    hideSpotTooltip() {
        const tooltip = document.getElementById('map-tooltip');
        if (tooltip) {
            tooltip.style.opacity = '0';
        }
    }

    createMapRipple(spot) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 4px;
            height: 4px;
            background: var(--sketch-orange);
            border-radius: 50%;
            transform: translate(-50%, -50%) scale(0);
            animation: mapRipple 0.8s ease-out;
            pointer-events: none;
            z-index: 5;
        `;

        spot.appendChild(ripple);
        setTimeout(() => ripple.remove(), 800);
    }

    // ========================================
    // サービス円形アイコン
    // ========================================
    initServiceCircles() {
        const serviceCircles = document.querySelectorAll('.service-circle');

        serviceCircles.forEach(circle => {
            const icon = circle.querySelector('.circle-icon');
            
            circle.addEventListener('mouseenter', () => {
                circle.style.transform = 'translateY(-12px) scale(1.05) rotate(2deg)';
                icon.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.2)';
                
                // アイコン内の輝き効果
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: absolute;
                    top: 20%;
                    right: 20%;
                    width: 8px;
                    height: 8px;
                    background: rgba(255, 255, 255, 0.8);
                    border-radius: 50%;
                    animation: sparkle 0.6s ease-out;
                    pointer-events: none;
                `;
                icon.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 600);
            });

            circle.addEventListener('mouseleave', () => {
                circle.style.transform = 'translateY(0) scale(1) rotate(0deg)';
                icon.style.boxShadow = 'var(--shadow-medium)';
            });

            circle.addEventListener('click', () => {
                // クリック時の楽しいアニメーション
                circle.style.animation = 'bounce 0.6s ease-in-out';
                setTimeout(() => {
                    circle.style.animation = '';
                }, 600);
            });
        });
    }

    // ========================================
    // フローステップ
    // ========================================
    initFlowSteps() {
        const flowSteps = document.querySelectorAll('.flow-step');

        flowSteps.forEach((step, index) => {
            step.addEventListener('mouseenter', () => {
                step.style.transform = 'translateY(-10px) rotate(2deg) scale(1.02)';
                
                const stepIcon = step.querySelector('.step-icon');
                if (stepIcon) {
                    stepIcon.style.transform = 'scale(1.1) rotate(-2deg)';
                }
            });

            step.addEventListener('mouseleave', () => {
                step.style.transform = 'translateY(0) rotate(0deg) scale(1)';
                
                const stepIcon = step.querySelector('.step-icon');
                if (stepIcon) {
                    stepIcon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
    }

    // ========================================
    // FAQ アコーディオン
    // ========================================
    initFAQAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach((item, index) => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            if (!question || !answer) return;

            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // 他のFAQを閉じる
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        const otherQuestion = otherItem.querySelector('.faq-question');
                        if (otherAnswer) otherAnswer.style.maxHeight = '0';
                        if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
                    }
                });

                // クリックされたFAQをトグル
                if (isActive) {
                    item.classList.remove('active');
                    question.setAttribute('aria-expanded', 'false');
                    answer.style.maxHeight = '0';
                } else {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                    answer.style.maxHeight = answer.scrollHeight + 20 + 'px';
                    
                    // スムーズスクロール
                    setTimeout(() => {
                        question.scrollIntoView({
                            behavior: 'smooth',
                            block: 'center'
                        });
                    }, 300);
                }
            });
        });
    }

    // ========================================
    // 優しいインタラクション追加
    // ========================================
    addGentleInteractions() {
        // ボタンの優しいホバー効果
        const buttons = document.querySelectorAll('.btn-sketch');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-3px) scale(1.02)';
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) scale(1)';
            });

            button.addEventListener('mousedown', () => {
                button.style.transform = 'translateY(-1px) scale(0.98)';
            });

            button.addEventListener('mouseup', () => {
                button.style.transform = 'translateY(-3px) scale(1.02)';
            });
        });

        // レビューカードの優しい動き
        const reviewCards = document.querySelectorAll('.review-card');
        reviewCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-6px) rotate(1deg)';
                card.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) rotate(0deg)';
                card.style.boxShadow = 'var(--shadow-soft)';
            });
        });

        // スムーススクロール
        this.initSmoothScrolling();
    }

    // ========================================
    // スムーススクロール
    // ========================================
    initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const offsetTop = target.offsetTop - 60;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// CSS Animation Keyframes を動的に追加
const addAuthenticAnimations = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes mapRipple {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(8);
                opacity: 0;
            }
        }

        @keyframes sparkle {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1) rotate(180deg);
                opacity: 0.8;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }

        @keyframes bounce {
            0%, 100% {
                transform: translateY(0) scale(1);
            }
            25% {
                transform: translateY(-10px) scale(1.05);
            }
            50% {
                transform: translateY(-5px) scale(1.02);
            }
            75% {
                transform: translateY(-8px) scale(1.03);
            }
        }

        .fade-in-up {
            opacity: 0;
            transform: translateY(40px);
            transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .fade-in-up.visible {
            opacity: 1;
            transform: translateY(0);
        }

        .scale-in {
            opacity: 0;
            transform: scale(0.8) rotate(-5deg);
            transition: all 0.7s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .scale-in.visible {
            opacity: 1;
            transform: scale(1) rotate(0deg);
        }

        /* トランジションの統一 */
        .flow-step,
        .service-circle,
        .category-item,
        .map-spot,
        .review-card,
        .btn-sketch {
            transition: all var(--transition-gentle);
        }

        .step-icon,
        .circle-icon {
            transition: all var(--transition-gentle);
        }

        /* スクロールバーのスタイリング */
        ::-webkit-scrollbar {
            width: 8px;
        }

        ::-webkit-scrollbar-track {
            background: var(--warm-beige);
        }

        ::-webkit-scrollbar-thumb {
            background: var(--soft-blue);
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: var(--sketch-blue);
        }
    `;
    document.head.appendChild(style);
};

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    addAuthenticAnimations();
    new AuthenticInteractions();
});

// パフォーマンス監視
if (typeof performance !== 'undefined') {
    window.addEventListener('load', () => {
        setTimeout(() => {
            console.log('🌸 Authentic wireframe loaded');
        }, 0);
    });
}