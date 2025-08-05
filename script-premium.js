// ========================================
// Premium Interactive Script - 滋賀ドライブ旅
// 洗練されたマイクロインタラクション
// ========================================

class PremiumInteractions {
    constructor() {
        this.init();
    }

    init() {
        // DOM読み込み完了後に実行
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeAll());
        } else {
            this.initializeAll();
        }
    }

    initializeAll() {
        this.initScrollAnimations();
        this.initFlowSteps();
        this.initCategoryCards();
        this.initCarousel();
        this.initReviews();
        this.initFAQ();
        this.initParallax();
        this.initSmoothScrolling();
        this.initPreloader();
        this.addMicroInteractions();
        
        console.log('🎨 Premium interactions initialized');
    }

    // ========================================
    // スクロールアニメーション (Intersection Observer)
    // ========================================
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // スタジオでの段階的アニメーション
                    if (entry.target.classList.contains('flow-container')) {
                        this.animateFlowSteps();
                    }
                    
                    if (entry.target.classList.contains('cards-grid')) {
                        this.animateCards();
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // アニメーション対象要素を監視
        document.querySelectorAll('.fade-in, .scale-in, .flow-container, .cards-grid').forEach(el => {
            observer.observe(el);
        });
    }

    animateFlowSteps() {
        const steps = document.querySelectorAll('.flow-step');
        steps.forEach((step, index) => {
            setTimeout(() => {
                step.classList.add('visible');
                step.style.transform = 'translateY(0)';
                step.style.opacity = '1';
            }, index * 200);
        });
    }

    animateCards() {
        const cards = document.querySelectorAll('.category-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
                card.style.transform = 'translateY(0)';
                card.style.opacity = '1';
            }, index * 150);
        });
    }

    // ========================================
    // セクション4: フローステップ
    // ========================================
    initFlowSteps() {
        const steps = document.querySelectorAll('.flow-step');
        
        steps.forEach((step, index) => {
            step.addEventListener('mouseenter', () => {
                // ホバー時のエフェクト
                step.style.transform = 'translateY(-15px) scale(1.02)';
                step.querySelector('.step-circle').style.background = 
                    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            });

            step.addEventListener('mouseleave', () => {
                step.style.transform = 'translateY(0) scale(1)';
                step.querySelector('.step-circle').style.background = 
                    'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #0ea5e9 100%)';
            });

            // クリック時のパルス効果
            step.addEventListener('click', () => {
                step.classList.add('pulse');
                setTimeout(() => step.classList.remove('pulse'), 600);
            });
        });
    }

    // ========================================
    // セクション5: カテゴリカード
    // ========================================
    initCategoryCards() {
        const cards = document.querySelectorAll('.category-card');

        cards.forEach(card => {
            const image = card.querySelector('.card-image img');
            const overlay = card.querySelector('.card-overlay');
            const link = card.querySelector('.card-link');

            // マウスホバー効果
            card.addEventListener('mouseenter', () => {
                image.style.transform = 'scale(1.08)';
                overlay.style.opacity = '1';
                link.style.color = '#f59e0b';
                
                // カードの傾き効果
                card.style.transform = 'translateY(-12px) rotateX(5deg)';
            });

            card.addEventListener('mouseleave', () => {
                image.style.transform = 'scale(1)';
                overlay.style.opacity = '0';
                link.style.color = '#3b82f6';
                card.style.transform = 'translateY(0) rotateX(0deg)';
            });

            // クリック時のリップル効果
            card.addEventListener('click', (e) => {
                this.createRipple(e, card);
            });
        });
    }

    // リップル効果の作成
    createRipple(event, element) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
            z-index: 10;
        `;

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }

    // ========================================
    // セクション6: カルーセル
    // ========================================
    initCarousel() {
        const track = document.getElementById('carouselTrack');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const dots = document.querySelectorAll('.dot');
        
        if (!track) return;

        let currentIndex = 0;
        const cards = track.querySelectorAll('.course-card');
        const totalCards = cards.length;
        let autoScrollInterval;

        // カード位置の更新
        const updateCarousel = (index) => {
            const cardWidth = cards[0].offsetWidth + 32; // gap included
            track.style.transform = `translateX(-${index * cardWidth}px)`;
            
            // ドットの更新
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });

            currentIndex = index;
        };

        // 前へボタン
        prevBtn?.addEventListener('click', () => {
            const newIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1;
            updateCarousel(newIndex);
            this.restartAutoScroll();
        });

        // 次へボタン
        nextBtn?.addEventListener('click', () => {
            const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
            updateCarousel(newIndex);
            this.restartAutoScroll();
        });

        // ドットナビゲーション
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                updateCarousel(index);
                this.restartAutoScroll();
            });
        });

        // 自動スクロール
        const startAutoScroll = () => {
            autoScrollInterval = setInterval(() => {
                const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
                updateCarousel(newIndex);
            }, 6000);
        };

        this.restartAutoScroll = () => {
            clearInterval(autoScrollInterval);
            startAutoScroll();
        };

        // カードホバー効果
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                clearInterval(autoScrollInterval);
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', () => {
                startAutoScroll();
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        startAutoScroll();
    }

    // ========================================
    // セクション7: レビュー
    // ========================================
    initReviews() {
        const reviewCards = document.querySelectorAll('.review-card');
        
        reviewCards.forEach((card, index) => {
            // 段階的に表示
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);

            // ホバー効果
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.15)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '0 5px 20px rgba(59, 130, 246, 0.08)';
            });
        });
    }

    // ========================================
    // セクション8: FAQ アコーディオン
    // ========================================
    initFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // 他のFAQを閉じる
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    otherAnswer.style.maxHeight = '0';
                });

                // クリックされたFAQをトグル
                if (!isActive) {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    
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
    // セクション9: パララックス効果
    // ========================================
    initParallax() {
        const parallaxElements = document.querySelectorAll('.cta-background img');
        
        const handleScroll = () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const rate = scrolled * -0.3;
                const section = element.closest('.footer-cta');
                
                if (section) {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;
                    const windowHeight = window.innerHeight;
                    
                    if (scrolled + windowHeight > sectionTop && 
                        scrolled < sectionTop + sectionHeight) {
                        element.style.transform = `translateY(${rate}px)`;
                    }
                }
            });
        };

        // スクロールイベントのデバウンス
        let ticking = false;
        const updateParallax = () => {
            handleScroll();
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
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
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ========================================
    // プリローダー
    // ========================================
    initPreloader() {
        // 画像の遅延読み込み
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('loading');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => {
                img.classList.add('loading');
                imageObserver.observe(img);
            });
        }
    }

    // ========================================
    // マイクロインタラクション
    // ========================================
    addMicroInteractions() {
        // ボタンホバー時の効果音（オプション）
        const buttons = document.querySelectorAll('.btn-premium, .carousel-btn, .add-all-btn');
        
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

        // スクロール進捗バー（オプション）
        this.addScrollProgressBar();
        
        // 要素の段階的表示
        this.addStaggeredAnimations();
    }

    // スクロール進捗バー
    addScrollProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #3b82f6, #f59e0b);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrolled / maxScroll) * 100;
            progressBar.style.width = progress + '%';
        });
    }

    // 段階的アニメーション
    addStaggeredAnimations() {
        const animateElements = (selector, delay = 100) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((el, index) => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, index * delay);
            });
        };

        // ページ読み込み時の段階的表示
        setTimeout(() => {
            animateElements('.course-card', 150);
            animateElements('.review-card', 200);
            animateElements('.faq-item', 100);
        }, 500);
    }
}

// CSS Animation Keyframes を動的に追加
const addAnimationStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }

        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }

        .pulse {
            animation: pulse 0.6s ease-in-out;
        }

        .loading {
            filter: blur(5px);
            transition: filter 0.3s;
        }

        .floating {
            animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }

        .shimmer::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            animation: shimmer 2s infinite;
        }

        @keyframes shimmer {
            0% { left: -100%; }
            100% { left: 100%; }
        }

        .scale-in {
            transform: scale(0.8);
            opacity: 0;
            transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .scale-in.visible {
            transform: scale(1);
            opacity: 1;
        }

        .fade-in {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .fade-in.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
};

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    addAnimationStyles();
    new PremiumInteractions();
});

// グローバルエラーハンドリング
window.addEventListener('error', (e) => {
    console.warn('Non-critical error caught:', e.error);
});

// パフォーマンス監視（開発用）
if (typeof performance !== 'undefined' && performance.mark) {
    performance.mark('premium-script-loaded');
}