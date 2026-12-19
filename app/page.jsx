import Header from "../components/Header";
import Hero from "../components/Hero";
import Invitation from "../components/Invitation";
import Countdown from "../components/Countdown";
import MeetCouple from "../components/MeetCouple";
import Story from "../components/Story";
import Programme from "../components/Programme";
import Venue from "../components/Venue";
import Practical from "../components/Practical";
import RSVP from "../components/RSVP";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import RevealAnimations from "../components/RevealAnimations";

export default function WeddingPage() {
  return (
    <>
      <a className="skip" href="#invitation">
        Aller au contenu
      </a>
      <Header />
      <main>
        <Hero />
        <Invitation />
        <Countdown />
        <MeetCouple />
        <Story />
        <Programme />
        <Venue />
        <Practical />
        <RSVP />
        <FAQ />
        <Footer />
      </main>
      <RevealAnimations />
    </>
  );
}
