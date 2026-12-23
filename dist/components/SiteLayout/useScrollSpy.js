// Scroll-spy hook: tracks which navigation item is in view based on
// intersection with its heading element.
// All motion stops under prefers-reduced-motion: the anchor never jumps
// out from under the user's finger.
//
// `navItems` is injected by the caller so the hook stays free of
// site-specific content imports.
import { useCallback, useEffect, useRef, useState } from "react";
export function useScrollSpy(navItems) {
    const [activeId, setActiveId] = useState(navItems[0]?.id ?? "home");
    const lockRef = useRef(null);
    const lockTimerRef = useRef(undefined);
    const computeActive = useCallback(() => {
        if (lockRef.current)
            return;
        if (window.scrollY < 40) {
            setActiveId(navItems[0]?.id ?? "home");
            return;
        }
        const lettureHeading = document.getElementById("letture-heading");
        if (lettureHeading &&
            (lettureHeading.getBoundingClientRect().top <=
                Math.min(320, window.innerHeight * 0.4) ||
                window.scrollY + window.innerHeight >=
                    document.documentElement.scrollHeight - 2)) {
            setActiveId("letture");
            return;
        }
        const band = window.matchMedia("(max-width: 1024px)").matches ? 96 : 128;
        let current = navItems[0]?.id ?? "home";
        for (const { id } of navItems) {
            const heading = document.getElementById(id === navItems[0]?.id ? "home-heading" : `${id}-heading`);
            if (heading && heading.getBoundingClientRect().top <= band)
                current = id;
        }
        setActiveId(current);
    }, [navItems]);
    const releaseLock = useCallback(() => {
        if (!lockRef.current)
            return;
        lockRef.current = null;
        window.clearTimeout(lockTimerRef.current);
        computeActive();
    }, [computeActive]);
    const armLockSettle = useCallback((delay) => {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = window.setTimeout(releaseLock, delay);
    }, [releaseLock]);
    useEffect(() => {
        const ids = navItems.map((item) => item.id);
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((el) => el !== null);
        if (elements.length === 0)
            return;
        const onGesture = () => {
            if (!lockRef.current)
                return;
            lockRef.current = null;
            window.clearTimeout(lockTimerRef.current);
        };
        window.addEventListener("wheel", onGesture, { passive: true });
        window.addEventListener("touchstart", onGesture, { passive: true });
        window.addEventListener("touchmove", onGesture, { passive: true });
        window.addEventListener("pointerdown", onGesture, { passive: true });
        let raf = 0;
        const onScroll = () => {
            const lock = lockRef.current;
            if (lock) {
                const y = window.scrollY;
                const delta = y - lock.lastY;
                lock.lastY = y;
                const maxY = document.documentElement.scrollHeight - window.innerHeight;
                const jumped = Math.abs(delta) > window.innerHeight;
                const overshot = lock.direction > 0
                    ? y > lock.targetY + 48
                    : lock.direction < 0
                        ? y < lock.targetY - 48
                        : Math.abs(y - lock.targetY) > 48;
                const atFootAway = y >= maxY - 2 && lock.targetY < maxY - 48;
                const atTopAway = y < 40 && lock.targetY > 48;
                if (jumped || overshot || atFootAway || atTopAway) {
                    releaseLock();
                }
                else {
                    armLockSettle(200);
                }
            }
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(computeActive);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("scrollend", releaseLock);
        computeActive();
        const settle = () => computeActive();
        window.addEventListener("load", settle);
        const onHashChange = () => {
            if (lockRef.current &&
                window.location.hash !== `#${lockRef.current.id}`) {
                releaseLock();
            }
            else {
                computeActive();
            }
        };
        window.addEventListener("hashchange", onHashChange);
        document.fonts?.ready.then(settle).catch(() => { });
        const restoreSmooth = window.setTimeout(() => document.documentElement.classList.remove("anchor-load"), 1200);
        const observer = new IntersectionObserver(() => computeActive(), {
            rootMargin: "-96px 0px -85% 0px",
            threshold: 0,
        });
        for (const el of elements)
            observer.observe(el);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(raf);
            window.clearTimeout(lockTimerRef.current);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("scrollend", releaseLock);
            window.removeEventListener("load", settle);
            window.clearTimeout(restoreSmooth);
            window.removeEventListener("hashchange", onHashChange);
            window.removeEventListener("wheel", onGesture);
            window.removeEventListener("touchstart", onGesture);
            window.removeEventListener("touchmove", onGesture);
            window.removeEventListener("pointerdown", onGesture);
            window.removeEventListener("keydown", onGesture);
        };
    }, [computeActive, releaseLock, armLockSettle, navItems]);
    const handleNavigate = useCallback((id) => {
        document.documentElement.classList.remove("anchor-load");
        const section = document.getElementById(id);
        const maxY = document.documentElement.scrollHeight - window.innerHeight;
        const margin = section
            ? parseFloat(getComputedStyle(section).scrollMarginTop) || 0
            : 0;
        const targetY = section
            ? Math.min(Math.max(window.scrollY + section.getBoundingClientRect().top - margin, 0), Math.max(maxY, 0))
            : window.scrollY;
        lockRef.current = {
            id,
            targetY,
            lastY: window.scrollY,
            direction: Math.sign(targetY - window.scrollY),
        };
        armLockSettle(1200);
        setActiveId(id);
    }, [armLockSettle]);
    return { activeId, handleNavigate };
}
//# sourceMappingURL=useScrollSpy.js.map