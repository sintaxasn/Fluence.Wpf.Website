import {useEffect, useRef} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import statusLight from '@site/../docs/screenshots/gallery/status-light.png';
import statusDark from '@site/../docs/screenshots/gallery/status-dark.png';
import styles from './index.module.css';

const benefits = [
  {title: 'Controls for forms and navigation', description: 'Build a form with pickers and validation, or add tabs, navigation, and dialogs to an existing window.'},
  {title: 'Light, dark, and high contrast', description: 'Follow the Windows accent or choose your own color. Change the theme while the app is open.'},
  {title: 'Title bars and backdrops', description: 'Add your own content to the title bar. Request Mica or Acrylic on Windows versions that support it.'},
  {title: 'Supported .NET versions', description: 'Use Fluence.Wpf on .NET Framework 4.7.2 or .NET 10 for Windows.'},
];

function Arrow() {
  return <span aria-hidden="true">→</span>;
}
export default function Home() {
  const lightLockup = useBaseUrl('/Fluence_Lockup_Horizontal_Light.png');
  const darkLockup = useBaseUrl('/Fluence_Lockup_Horizontal_Dark.png');
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!page || !('IntersectionObserver' in window) || motionPreference.matches) return;

    const sections = Array.from(page.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.15) return;
        const element = entry.target as HTMLElement;
        element.dataset.visible = 'true';
        observer.unobserve(element);
      });
    }, {threshold: 0.15});

    // Keep content visible when scripts are unavailable or before motion is activated.
    sections.forEach((section) => {
      const bounds = section.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        section.dataset.visible = 'true';
      } else {
        observer.observe(section);
      }
    });
    page.dataset.motionReady = 'true';

    const revealSection = (section: HTMLElement | null | undefined, instant = false) => {
      if (!section) return;
      if (instant) section.dataset.instant = 'true';
      section.dataset.visible = 'true';
      observer.unobserve(section);
    };
    const revealAncestors = (element: Element | null) => {
      let section = element?.closest<HTMLElement>('[data-reveal]');
      while (section && page.contains(section)) {
        revealSection(section, true);
        section = section.parentElement?.closest<HTMLElement>('[data-reveal]');
      }
    };
    const revealFocused = (event: FocusEvent) => {
      const target = event.target as Element | null;
      revealAncestors(target);
    };
    const revealHashTarget = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      try {
        revealAncestors(document.getElementById(decodeURIComponent(hash)));
      } catch {
        // A malformed fragment must not interrupt observer cleanup.
      }
    };
    const revealForReducedMotion = () => {
      if (!motionPreference.matches) return;
      sections.forEach((section) => revealSection(section, true));
      observer.disconnect();
      delete page.dataset.motionReady;
    };
    page.addEventListener('focusin', revealFocused);
    window.addEventListener('hashchange', revealHashTarget);
    motionPreference.addEventListener('change', revealForReducedMotion);
    revealHashTarget();

    return () => {
      observer.disconnect();
      page.removeEventListener('focusin', revealFocused);
      window.removeEventListener('hashchange', revealHashTarget);
      motionPreference.removeEventListener('change', revealForReducedMotion);
      delete page.dataset.motionReady;
    };
  }, []);

  return (
    <Layout title="Fluence.Wpf" description="Windows 11-style controls, automatic light and dark themes, and custom accent colors for WPF. The PowerShell module adds dialogs and windows to scripts.">
      <main ref={pageRef} className={styles.page}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroLogoBanner}>
            <img className={`${styles.heroLockup} ${styles.heroLockupLight}`} src={lightLockup} alt="Fluence.Wpf" />
            <img className={`${styles.heroLockup} ${styles.heroLockupDark}`} src={darkLockup} alt="Fluence.Wpf" />
          </div>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <Heading as="h1" id="hero-title" className={styles.heroTitle}>
                <span className={styles.heroTitleAccent}>Fluent design</span><span className={styles.heroTitleNeutral}>&nbsp;for&nbsp;</span><span className={styles.heroTitleAccent}>WPF</span>
              </Heading>
              <p className={styles.heroLead}>Beautiful Windows 11-style controls and theming for WPF applications, without the Windows App SDK dependency. And a PowerShell module for admins who want to build their own UIs.</p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryAction} to="/docs/csharp">Start with C# <Arrow /></Link>
                <Link className={styles.secondaryAction} to="/docs/powershell">Start with PowerShell <Arrow /></Link>
              </div>
              <p className={styles.heroMeta}>Windows 10 version 1809+ <span aria-hidden="true">·</span> BSD 3-Clause</p>
            </div>
            <div className={styles.heroVisual}>
              <img src={statusLight} alt="Fluence.Wpf gallery showing status and progress controls in light theme" className={`${styles.heroScreenshot} ${styles.heroScreenshotLight}`} />
              <img src={statusDark} alt="Fluence.Wpf gallery showing status and progress controls in dark theme" className={`${styles.heroScreenshot} ${styles.heroScreenshotDark}`} />
            </div>
          </div>
          <div className={styles.heroRule} aria-hidden="true" />
        </section>

        <section className={styles.benefits} aria-labelledby="benefits-title" data-reveal="section">
          <div className={styles.contentWidth}>
            <div className={styles.benefitsHeading}>
              <Heading as="h2" id="benefits-title">Update an existing WPF app</Heading>
              <p>Keep your XAML, bindings, and commands. Choose from over 60 controls when adding to an existing app or starting a new one.</p>            </div>
            <div className={styles.benefitGrid}>
              {benefits.map((benefit) => (
                <article className={styles.benefitCard} key={benefit.title}>
                  <Heading as="h3">{benefit.title}</Heading>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
            <Link className={styles.textLink} to="/features">Explore all features <Arrow /></Link>
          </div>
        </section>
        <section className={styles.paths} aria-labelledby="paths-title" data-reveal="section">
          <div className={styles.contentWidth}>
            <Heading as="h2" id="paths-title">Get started</Heading>
            <div className={styles.pathGrid}>
              <article className={styles.pathCard}>
                <span className={styles.pathLabel}>C# LIBRARY</span>
                <Heading as="h3">Build a Fluent WPF window</Heading>
                <p>Apply a theme before opening your first window, then add controls in XAML.</p>
                <Link className={styles.textLink} to="/docs/csharp/usage">Open the C# walkthrough <Arrow /></Link>
              </article>
              <article className={styles.pathCard}>
                <span className={styles.pathLabel}>POWERSHELL MODULE</span>
                <Heading as="h3">Show a dialog from a script</Heading>
                <p>Import the module, show a message, and read validated input from a form.</p>
                <Link className={styles.textLink} to="/docs/powershell/usage">Open the PowerShell guide <Arrow /></Link>
              </article>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
