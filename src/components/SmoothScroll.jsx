import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const SCROLL_KEY = 'scroll-' + window.location.pathname;

    const lenis = new Lenis({
      wrapper: window,
      content: document.documentElement,
      smoothWheel: true,
      lerp: 0.08,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // 保存滚动位置（离开页面时）
    // 只用 pagehide，禁止 beforeunload（它会阻止 bfcache 导致闪屏）
    const saveScroll = () => {
      sessionStorage.setItem(SCROLL_KEY, String(lenis.animatedScroll));
    };
    window.addEventListener('pagehide', saveScroll);

    // 恢复滚动位置
    // 优先使用 <head> 中阻塞脚本预设的值（页面渲染前就已设置）
    const restorePos = window.__restoreScroll;
    if (typeof restorePos === 'number' && restorePos > 0) {
      window.scrollTo(0, restorePos);
      lenis.scrollTo(restorePos, { immediate: true });
      delete window.__restoreScroll;
    } else {
      // 兜底：从 sessionStorage 读取
      const saved = sessionStorage.getItem(SCROLL_KEY);
      if (saved) {
        const pos = parseFloat(saved);
        if (pos > 0) {
          window.scrollTo(0, pos);
          lenis.scrollTo(pos, { immediate: true });
        }
        sessionStorage.removeItem(SCROLL_KEY);
      }
    }

    // 显示页面（如果之前被 head 脚本隐藏了）
    // 用双 RAF 确保浏览器已应用滚动位置后再显示，彻底消除闪屏
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        var s = document.documentElement.style;
        s.opacity = '';
        s.transition = '';
        s.visibility = '';
      });
    });

    // 安全阀：500ms 后强制显示，防止页面卡在不可见状态
    var safety = setTimeout(function() {
      var s = document.documentElement.style;
      s.opacity = '';
      s.transition = '';
      s.visibility = '';
    }, 500);

    // 处理 bfcache 恢复
    const onPageShow = (e) => {
      if (e.persisted) {
        lenis.resize();
      }
    };
    window.addEventListener('pageshow', onPageShow);

    return () => {
      clearTimeout(safety);
      window.removeEventListener('pagehide', saveScroll);
      window.removeEventListener('pageshow', onPageShow);
      lenis.destroy();
      gsap.ticker.remove(() => {});
    };
  }, []);

  return null;
}
