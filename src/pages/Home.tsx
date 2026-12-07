import Hero from "@/components/Hero";
import Glance from "@/components/Glance";
import Tours from "@/components/Tours";
import RouteMap from "@/components/RouteMap";
import { Uzbekistan, Kyrgyzstan } from "@/components/Places";
import Gallery from "@/components/Gallery";
import Videos from "@/components/Videos";
import { Why, Reviews, Faq } from "@/components/Extras";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Videos />
      <Glance />
      <Tours />
      <RouteMap />
      <Uzbekistan />
      <Kyrgyzstan />
      <Gallery />
      <Why />
      <Reviews />
      <Faq />
      <Contact />
    </>
  );
}
