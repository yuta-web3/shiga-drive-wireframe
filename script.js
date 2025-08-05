// ========================================
// 共通設定
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // セクション4: パッケージ作成フロー
    // ========================================
    const flowSteps = document.querySelectorAll('.flow-step');
    const flowContainer = document.querySelector('.flow-container');
    
    // スクロール位置に応じてステップをアクティブ化
    if (flowContainer) {
        flowContainer.addEventListener('scroll', function() {
            const scrollLeft = flowContainer.scrollLeft;
            const containerWidth = flowContainer.offsetWidth;
            
            flowSteps.forEach((step, index) => {
                const stepLeft = step.offsetLeft;
                const stepWidth = step.offsetWidth;
                const stepCenter = stepLeft + (stepWidth / 2);
                const containerCenter = scrollLeft + (containerWidth / 2);
                
                if (Math.abs(stepCenter - containerCenter) < stepWidth / 2) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
        });
        
        // 初期状態で最初のステップをアクティブに
        if (flowSteps.length > 0) {
            flowSteps[0].classList.add('active');
        }
    }
    
    // ========================================
    // セクション6: モデルコース特集（カルーセル）
    // ========================================
    const carousel = {
        track: document.querySelector('.carousel-track'),
        cards: document.querySelectorAll('.course-card'),
        btnPrev: document.querySelector('.carousel-btn.prev'),
        btnNext: document.querySelector('.carousel-btn.next'),
        dots: document.querySelectorAll('.dot'),
        currentIndex: 0,
        autoScrollInterval: null,
        
        init() {
            if (!this.track || this.cards.length === 0) return;
            
            // ボタンイベント
            this.btnPrev?.addEventListener('click', () => this.slidePrev());
            this.btnNext?.addEventListener('click', () => this.slideNext());
            
            // ドットナビゲーション
            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.slideTo(index));
            });
            
            // 自動スクロール開始
            this.startAutoScroll();
            
            // ホバーで自動スクロール停止
            this.track.addEventListener('mouseenter', () => this.stopAutoScroll());
            this.track.addEventListener('mouseleave', () => this.startAutoScroll());
        },
        
        slideTo(index) {
            const cardWidth = this.cards[0].offsetWidth;
            const gap = 30;
            const offset = index * (cardWidth + gap);
            
            this.track.style.transform = `translateX(-${offset}px)`;
            this.currentIndex = index;
            
            // ドットの更新
            this.dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        },
        
        slidePrev() {
            const newIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.cards.length - 1;
            this.slideTo(newIndex);
        },
        
        slideNext() {
            const newIndex = this.currentIndex < this.cards.length - 1 ? this.currentIndex + 1 : 0;
            this.slideTo(newIndex);
        },
        
        startAutoScroll() {
            this.stopAutoScroll();
            this.autoScrollInterval = setInterval(() => this.slideNext(), 6000);
        },
        
        stopAutoScroll() {
            if (this.autoScrollInterval) {
                clearInterval(this.autoScrollInterval);
                this.autoScrollInterval = null;
            }
        }
    };
    
    carousel.init();
    
    // ========================================
    // セクション7: 口コミスライダー
    // ========================================
    const reviewTrack = document.querySelector('.review-track');
    if (reviewTrack) {
        // 要素を複製して無限ループを作成
        const reviews = reviewTrack.innerHTML;
        reviewTrack.innerHTML = reviews + reviews + reviews;
    }
    
    // ========================================
    // セクション8: FAQ アコーディオン
    // ========================================
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question?.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            // 他のFAQを閉じる
            faqItems.forEach(otherItem => {
                const otherQuestion = otherItem.querySelector('.faq-question');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                
                otherQuestion?.setAttribute('aria-expanded', 'false');
                otherItem.classList.remove('active');
            });
            
            // クリックされたFAQをトグル
            if (!isExpanded) {
                this.setAttribute('aria-expanded', 'true');
                item.classList.add('active');
            }
        });
    });
    
    // ========================================
    // セクション9: パララックス効果
    // ========================================
    const ctaBackground = document.querySelector('.cta-background img');
    
    if (ctaBackground) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            const ctaSection = ctaBackground.closest('.footer-cta');
            const sectionTop = ctaSection.offsetTop;
            const sectionHeight = ctaSection.offsetHeight;
            const windowHeight = window.innerHeight;
            
            // セクションが見える範囲にある時のみパララックスを適用
            if (scrolled + windowHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
                ctaBackground.style.transform = `translateY(${rate}px)`;
            }
        });
    }
    
    // ========================================
    // Intersection Observer（フェードイン効果）
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // 各セクションにフェードイン効果を適用
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-up');
        observer.observe(section);
    });
    
    // ========================================
    // スムーススクロール
    // ========================================
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // 画像の遅延読み込み
    // ========================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // ========================================
    // モバイルメニュー対応（将来の拡張用）
    // ========================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    }
    
    // ========================================
    // フォームバリデーション（将来の拡張用）
    // ========================================
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // フォーム送信処理をここに追加
            console.log('フォームが送信されました');
        });
    });
    
    // ========================================
    // アクセシビリティ: キーボードナビゲーション
    // ========================================
    document.addEventListener('keydown', function(e) {
        // Escキーでモーダルやメニューを閉じる
        if (e.key === 'Escape') {
            // アクティブな要素を閉じる処理
            document.querySelectorAll('.active').forEach(element => {
                element.classList.remove('active');
            });
        }
    });
    
    // ========================================
    // パフォーマンス: デバウンス処理
    // ========================================
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // スクロールイベントのデバウンス
    const debouncedScroll = debounce(() => {
        // スクロール時の処理
    }, 100);
    
    window.addEventListener('scroll', debouncedScroll);
    
    // ========================================
    // 初期化完了メッセージ
    // ========================================
    console.log('滋賀ドライブ旅 - ワイヤーフレーム初期化完了');
});