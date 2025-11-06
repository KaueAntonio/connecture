import HomeContent from "./components/HomeContent";
import Location from "./components/Location";
import BasePage from "../components/BasicPage";

export default function Home() {
  return (
    <BasePage>
      <HomeContent />
      <Location />
    </BasePage>
  );
}
