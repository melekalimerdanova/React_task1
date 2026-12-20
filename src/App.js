import styled from "styled-components";
import TopBar from "./components/TopBar";
import BannerSection from "./components/BannerSection";
import InfoCard from "./components/InfoCard";
import BottomBar from "./components/BottomBar";
import "./App.css";

const CardsRow = styled.section`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 80px;
  background-color: white;
  flex: 1;
`;

export default function App() {
  const clubCards = [
    {
      id: 1,
      photo: "/images/tennis-racket.png",
      heading: "Training",
      description: "Improve your technique with professional coaches."
    },
    {
      id: 2,
      photo: "/images/group.png",
      heading: "Community",
      description: "Meet other tennis lovers and play together."
    },
    {
      id: 3,
      photo: "/images/trophy.png",
      heading: "Tournaments",
      description: "Join club tournaments and challenge yourself."
    }
  ];

  return (
    <section className="page-shell">
      <TopBar brandTitle="Tennis Club" />

      <BannerSection
        heading="Welcome to Tennis Club"
        subtitle="Play, train and improve your tennis skills with our friendly community."
        actionLabel="Join the Club"
      />

      <CardsRow>
        {clubCards.map((entry) => (
          <InfoCard key={entry.id} item={entry} />
        ))}
      </CardsRow>

      <BottomBar note="© 2025 Tennis Club. All rights reserved." />
    </section>
  );
}