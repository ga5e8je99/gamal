import SiteHeader from "./components/quiet/SiteHeader";
import Intro from "./components/quiet/Intro";
import Work from "./components/quiet/Work";
import AboutQuiet from "./components/quiet/AboutQuiet";
import ExperienceQuiet from "./components/quiet/ExperienceQuiet";
import WorkWithMe from "./components/quiet/WorkWithMe";
import ContactQuiet from "./components/quiet/ContactQuiet";
import SiteFooter from "./components/quiet/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Intro />
        <Work />
        <AboutQuiet />
        <ExperienceQuiet />
        <WorkWithMe />
        <ContactQuiet />
      </main>
      <SiteFooter />
    </>
  );
}
