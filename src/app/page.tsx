import "@/components/sites/divinecure/divinecure.css";
import { Contact, ScrollTop } from "@/components/sites/divinecure/contact";
import { Header } from "@/components/sites/divinecure/header";
import {
  About,
  Banner,
  CategoryStrip,
  Footer,
  ProductSections,
  Reviews,
} from "@/components/sites/divinecure/sections";

export default function Home() {
  return (
    <div className="dc-page">
      <Header />
      <main>
        <CategoryStrip />
        <Banner />
        <About />
        <ProductSections />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  );
}
