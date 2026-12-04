import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './about.module.css';

export default function AboutPage() {
  return (
    <Layout title="About" description="Why Fluence.Wpf was created and who maintains it.">
      <main className={styles.page}>
        <header className={styles.header}>
          <div className={styles.contentWidth}>
            <Heading as="h1">About <span>Fluence.Wpf</span></Heading>
            <p>Windows 11-style controls for WPF apps and PowerShell scripts.</p>
          </div>
        </header>

        <section className={styles.story} aria-labelledby="about-project">
          <div className={styles.contentWidth}>
            <Heading as="h2" id="about-project">Why it exists</Heading>
            <p>Fluence.Wpf grew from work on <Link href="https://github.com/PSAppDeployToolkit/PSAppDeployToolkit">PSAppDeployToolkit</Link>, where deployment dialogs need to run across several versions of Windows. The project needed to keep WPF and give those dialogs the look of current Windows.</p>
            <p>Use the controls, themes, and window chrome in WPF projects targeting .NET Framework 4.7.2 or .NET 10. From PowerShell, you can show a dialog, collect form input, report progress, or load a window from XAML.</p>
            <div className={styles.storyLinks}>
              <Link to="/docs/csharp">C# library docs <span aria-hidden="true">→</span></Link>
              <Link to="/docs/powershell">PowerShell module docs <span aria-hidden="true">→</span></Link>
            </div>

          </div>
        </section>

        <section className={styles.project} aria-labelledby="about-source">
          <div className={styles.contentWidth}>
            <Heading as="h2" id="about-source">Source and licensing</Heading>
            <p>Dan Cunningham maintains the project on <Link href="https://github.com/sintaxasn/Fluence.Wpf">GitHub</Link>. The control library, PowerShell module, and Fluence-owned documentation and assets use the <Link href="https://github.com/sintaxasn/Fluence.Wpf/blob/main/LICENSE">BSD 3-Clause license</Link>.</p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
