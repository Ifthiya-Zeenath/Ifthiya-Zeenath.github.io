import { Footer, Navbar } from './components';
import { navItems, profile } from './data/profile';
import { projects } from './data/projects';
import { Hero, Projects } from './sections';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar items={navItems} />

      <main id="main-content">
        <Hero />
        <Projects projects={projects} />
      </main>

      <Footer name={profile.name} socialLinks={profile.socialLinks} />
    </>
  );
}

export default App;
