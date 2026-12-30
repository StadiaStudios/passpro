(function () {
    if (window.__passpro_navbar_loaded) return;
    window.__passpro_navbar_loaded = true;

    function injectBottomNavbarShadow() {
        let host = document.getElementById('nav-placeholder');
        if (!host) {
            host = document.createElement('div');
            host.id = 'nav-placeholder';
            document.body.appendChild(host);
        }
        host.innerHTML = '';
        const shadow = host.attachShadow({ mode: 'open' });

        const style = document.createElement('style');
        style.textContent = `
:host {
    all: initial;
}
.ppnav-shell {
    font-family: 'Inter', system-ui, sans-serif;
    color: #f3f3f3;
}
.ppnav-menu-toggle {
    position: fixed;
    left: 20px;
    bottom: 22px;
    z-index: 2147483647;
    display: grid;
    place-items: center;
    width: 54px;
    height: 54px;
    padding: 0;
    border: 1px solid rgba(255,255,255,0.16);
    border-left: 3px solid #1677d2;
    border-radius: 4px;
    background: rgba(25,27,29,0.97);
    color: #f4f4f4;
    box-shadow: 0 8px 26px rgba(0,0,0,0.42);
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.ppnav-menu-toggle:hover,
.ppnav-menu-toggle:focus-visible {
    background: #292d2f;
    border-color: rgba(49,151,255,0.7);
    border-left-color: #168bff;
    transform: translateX(2px);
}
.ppnav-menu-toggle:focus-visible,
.ppnav-close:focus-visible,
.ppnav-link:focus-visible {
    outline: 2px solid #69b4ff;
    outline-offset: 3px;
}
.ppnav-menu-glyph {
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 22px;
}
.ppnav-menu-glyph span {
    height: 2px;
    width: 100%;
    background: currentColor;
    transition: width 0.2s ease, background 0.2s ease;
}
.ppnav-menu-glyph span:last-child {
    width: 68%;
}
.ppnav-menu-toggle:hover .ppnav-menu-glyph span:last-child {
    width: 100%;
    background: #168bff;
}
.ppnav-shell.is-open .ppnav-menu-toggle {
    opacity: 0;
    pointer-events: none;
}
.ppnav-backdrop {
    position: fixed;
    inset: 0;
    z-index: 2147483645;
    background: rgba(0,0,0,0.68);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.28s ease, visibility 0.28s ease;
}
.ppnav-sidebar {
    position: fixed;
    inset: 0 auto 0 0;
    z-index: 2147483646;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 88vw;
    max-width: 340px;
    height: 100vh;
    height: 100dvh;
    padding: 28px 20px 20px;
    overflow-y: auto;
    border-right: 3px solid #1677d2;
    background:
        linear-gradient(135deg, rgba(33,36,38,0.99), rgba(17,19,20,0.99) 58%, rgba(12,14,15,0.99));
    box-shadow: 18px 0 48px rgba(0,0,0,0.5);
    transform: translateX(-105%);
    visibility: hidden;
    transition: transform 0.34s cubic-bezier(0.2,0.75,0.25,1), visibility 0s linear 0.34s;
}
.ppnav-shell.is-open .ppnav-sidebar {
    transform: translateX(0);
    visibility: visible;
    transition-delay: 0s;
}
.ppnav-shell.is-open .ppnav-backdrop {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
}
.ppnav-sidebar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 0 24px;
    border-bottom: 1px solid rgba(255,255,255,0.12);
}
.ppnav-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
}
.ppnav-brand-icon {
    display: block;
    width: 38px;
    height: 38px;
    border-radius: 3px;
    object-fit: contain;
    padding: 5px;
    box-sizing: border-box;
}
.ppnav-brand-name {
    display: block;
    max-width: calc(100vw - 180px);
    min-width: 0;
    overflow: hidden;
    color: #fff;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ppnav-close {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border: 1px solid rgba(255,255,255,0.14);
    border-radius: 3px;
    background: rgba(255,255,255,0.04);
    color: #d7d9d9;
    font: inherit;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}
.ppnav-close:hover {
    background: rgba(22,139,255,0.12);
    border-color: rgba(22,139,255,0.55);
    color: #69b4ff;
}
.ppnav-section-label {
    margin: 24px 0 12px 10px;
    color: #969a9b;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.18em;
}
.ppnav-links {
    display: flex;
    flex-direction: column;
    gap: 5px;
}
.ppnav-link {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    min-height: 58px;
    padding: 0 14px;
    border: 1px solid transparent;
    border-radius: 3px;
    background: transparent;
    color: #d4d6d7;
    text-decoration: none;
    font-size: 15px;
    font-weight: 500;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.ppnav-link:hover,
.ppnav-link:focus-visible {
    border-color: rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.08);
    color: #fff;
    transform: translateX(4px);
}
.ppnav-link[aria-current="page"] {
    border-color: rgba(22,139,255,0.22);
    background: linear-gradient(90deg, rgba(0,102,204,0.34), rgba(0,102,204,0.08));
    color: #fff;
    box-shadow: inset 3px 0 #168bff;
}
.ppnav-link .ppnav__icon-link__icon {
    display: block;
    width: 24px;
    height: 24px;
    flex: 0 0 24px;
    color: #a9adae;
    transition: color 0.2s ease, transform 0.2s ease;
}
.ppnav-link:hover .ppnav__icon-link__icon,
.ppnav-link:focus-visible .ppnav__icon-link__icon,
.ppnav-link[aria-current="page"] .ppnav__icon-link__icon {
    color: #69b4ff;
    transform: scale(1.08);
}
.ppnav-sidebar-footer {
    margin-top: auto;
    padding: 18px 10px 0;
    border-top: 1px solid rgba(255,255,255,0.1);
    color: #858a8b;
    font-size: 11px;
    letter-spacing: 0.08em;
}
@media (prefers-reduced-motion: reduce) {
    .ppnav-menu-toggle,
    .ppnav-menu-glyph span,
    .ppnav-backdrop,
    .ppnav-sidebar,
    .ppnav-link,
    .ppnav-link .ppnav__icon-link__icon {
        transition: none;
    }
}
`;

        const icons = {
            "Add New": `
<svg class="ppnav__icon-link__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g><rect width="24" height="24" fill="none"/><path fill="currentColor" d="M12 5a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2h-5v5a1 1 0 1 1-2 0v-5H6a1 1 0 1 1 0-2h5V6a1 1 0 0 1 1-1z"/></g></svg>`,
            "Passwords": `
<svg class="ppnav__icon-link__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g><rect width="24" height="24" fill="none"/><path fill="currentColor" d="M17 8V7a5 5 0 0 0-10 0v1H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2zm-8-1a3 3 0 0 1 6 0v1h-6V7zm10 3v9H5v-9h14zm-7 3a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/></g></svg>`,
            "website": `
<svg class="ppnav__icon-link__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g><rect width="24" height="24" fill="none"/><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.93 9H19a8 8 0 0 0-6.84-7.87A8.03 8.03 0 0 1 19.93 11zm-2.02 0h-2.06a12.53 12.53 0 0 0-1.7-6.6A8.03 8.03 0 0 1 17.91 11zm-6.18 0A10.5 10.5 0 0 1 12 4.07 10.5 10.5 0 0 1 13.27 11h-2.54zm4.44 0A12.07 12.07 0 0 0 12 4.71 12.07 12.07 0 0 0 9.74 11h4.52zM12 19.93A8 8 0 0 1 5.06 13h2.02c.15 2.1.81 4 1.77 5.37A7.99 7.99 0 0 0 12 19.93zm1.7-2.33A10.51 10.51 0 0 0 12 19.93a8.03 8.03 0 0 0 6.85-7.87H17.9c-.15 2.1-.81 4-1.77 5.37zm-7.63-4.6A7.98 7.98 0 0 1 4.07 12a8 8 0 0 1 1.87-5.33A11.92 11.92 0 0 0 6.63 12zm2.05 0H6.62a8.03 8.03 0 0 1 6.85-7.87c-.62 1.36-1.23 3.36-1.36 5.49zm6.33 0h-2.06a10.52 10.52 0 0 0-1.7 6.6c.62-1.36 1.23-3.36 1.36-5.49zm2.87 0a11.9 11.9 0 0 0-1.7 5.33 7.97 7.97 0 0 1-1.88-5.33h2.02zm-7.91 0a11.9 11.9 0 0 0 1.7-5.33A8.01 8.01 0 0 1 12 3.93c.62 1.36 1.23 3.36 1.36 5.49z"/></g></svg>`,
            "Settings": `
<svg class="ppnav__icon-link__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g><rect width="24" height="24" fill="none"/><path fill="currentColor" d="M19.43 12.98c.04-.32.07-.65.07-.98s-.03-.66-.07-.98l2.11-1.65a.5.5 0 0 0 .12-.64l-2-3.46a.5.5 0 0 0-.61-.22l-2.49 1a8.12 8.12 0 0 0-1.7-.98l-.38-2.65A.5.5 0 0 0 13 2h-2a.5.5 0 0 0-.50.42l-.39 2.65c-.61.24-1.19.56-1.7.98l-2.49-1a.5.5 0 0 0-.62.22l-2 3.46a.5.5 0 0 0 .12.64l2.11 1.65c-.04.32-.07.66-.07.98s.03.66.07.98l-2.11 1.65a.5.5 0 0 0-.12.64l2 3.46a.5.5 0 0 0 .61.22l2.49-1c.51.43 1.09.74 1.7.98l.39 2.65A.5.5 0 0 0 11 22h2a.5.5 0 0 0 .50-.42l.38-2.65c.61-.24 1.19-.55 1.7-.98l2.49 1a.5.5 0 0 0 .62-.22l2-3.46a.5.5 0 0 0-.12-.64l-2.11-1.65zM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></g></svg>`
        };

        const html = `
<div class="ppnav-shell">
    <button class="ppnav-menu-toggle" type="button" aria-label="Open navigation menu" aria-controls="passpro-sidebar" aria-expanded="false">
        <span class="ppnav-menu-glyph" aria-hidden="true"><span></span><span></span><span></span></span>
    </button>
    <div class="ppnav-backdrop"></div>
    <aside class="ppnav-sidebar" id="passpro-sidebar" role="dialog" aria-label="PassPro navigation" aria-modal="false" aria-hidden="true">
        <div class="ppnav-sidebar-header">
            <div class="ppnav-brand">
                <img class="ppnav-brand-icon" src="assets/favicon.png" alt="">
                <span class="ppnav-brand-name">PASS PRO</span>
            </div>
            <button class="ppnav-close" type="button" aria-label="Close navigation menu" tabindex="-1">&times;</button>
        </div>
        <div class="ppnav-section-label">GUIDE</div>
        <nav class="ppnav-links" aria-label="PassPro navigation">
            <a href="index.html" class="ppnav-link" tabindex="-1">${icons["Add New"]}<span>Add New</span></a>
            <a href="passwords.html" class="ppnav-link" tabindex="-1">${icons["Passwords"]}<span>Passwords</span></a>
            <a href="settings.html" class="ppnav-link" tabindex="-1">${icons["Settings"]}<span>Settings</span></a>
            <a href="https://stadiastudios.github.io/stadia/" class="ppnav-link" tabindex="-1">${icons["website"]}<span>StadiaStudios</span></a>
        </nav>
        <div class="ppnav-section-label">TOOLS</div>
        <nav class="ppnav-links" aria-label="PassPro navigation">
            <a href="pages/password-generator.html" class="ppnav-link" tabindex="-1"><span>Password Generator</span></a>
            <a href="pages/help.html" class="ppnav-link" tabindex="-1"><span>Support Page</span></a>
        </nav>
        <div class="ppnav-sidebar-footer">PASSPRO</div>
    </aside>
</div>
`;

        shadow.appendChild(style);
        const wrapper = document.createElement('div');
        wrapper.innerHTML = html.trim();
        wrapper.childNodes.forEach(n => shadow.appendChild(n));

        const shell = shadow.querySelector('.ppnav-shell');
        const menuToggle = shadow.querySelector('.ppnav-menu-toggle');
        const closeButton = shadow.querySelector('.ppnav-close');
        const sidebar = shadow.querySelector('.ppnav-sidebar');
        const backdrop = shadow.querySelector('.ppnav-backdrop');
        const brandName = shadow.querySelector('.ppnav-brand-name');
        const navLinks = shadow.querySelectorAll('.ppnav-link');
        function updateBrandName() {
            try {
                const raw = localStorage.getItem('pm_data');
                const data = raw ? JSON.parse(raw) : null;
                const username = data && typeof data.username === 'string' ? data.username.trim() : '';
                brandName.textContent = username || 'PASS PRO';
            } catch {
                brandName.textContent = 'PASS PRO';
            }
        }
        updateBrandName();

        const current = window.location.pathname.replace(/^\//, '');
        navLinks.forEach(link => {
            const href = link.getAttribute('href') || '';
            if (
                (!current && href.endsWith('index.html')) ||
                (current && href && current.toLowerCase().includes(href.replace('.html', '').toLowerCase()))
            ) {
                link.setAttribute('aria-current', 'page');
            }
        });

        let previousBodyOverflow = '';
        function setSidebarOpen(open, restoreFocus) {
            if (shell.classList.contains('is-open') === open) return;
            if (open) updateBrandName();
            shell.classList.toggle('is-open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            sidebar.setAttribute('aria-hidden', String(!open));
            sidebar.setAttribute('aria-modal', String(open));
            closeButton.tabIndex = open ? 0 : -1;
            navLinks.forEach(link => {
                link.tabIndex = open ? 0 : -1;
            });
            if (open) {
                previousBodyOverflow = document.body.style.overflow;
                document.body.style.overflow = 'hidden';
                const activeLink = sidebar.querySelector('[aria-current="page"]');
                (activeLink || closeButton).focus();
            } else {
                document.body.style.overflow = previousBodyOverflow;
                if (restoreFocus) menuToggle.focus();
            }
        }

        menuToggle.addEventListener('click', () => setSidebarOpen(true, false));
        closeButton.addEventListener('click', () => setSidebarOpen(false, true));
        backdrop.addEventListener('click', () => setSidebarOpen(false, true));
        navLinks.forEach(link => {
            link.addEventListener('click', () => setSidebarOpen(false, false));
        });
        sidebar.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setSidebarOpen(false, true);
                return;
            }
            if (event.key !== 'Tab') return;
            const focusable = [closeButton, ...navLinks];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && shadow.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && shadow.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", injectBottomNavbarShadow, { once: true });
    } else {
        injectBottomNavbarShadow();
    }
})();