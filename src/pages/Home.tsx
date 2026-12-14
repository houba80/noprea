import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import Welcome from '../components/Welcome';
import DiscoverNoprea from '../components/DiscoverNoprea';
import ReviewCarousel from '../components/ReviewCarousel';
import Gallery from '../components/Gallery';
import PlanYourStay from '../components/PlanYourStay';
import { fetchReviews } from '../api/index';

export default function Home() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    document.title = "NOPREA Boutique Hotel in Aswan | Haissa Island";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Discover NOPREA Boutique Hotel on Haissa Island, Aswan. Explore our accommodation, riverside dining and island experiences, then plan your stay directly with our team."
      );
    }
    
    const getReviews = async () => {
      try {
        const { data } = await fetchReviews();
        setReviews(data);
      } catch (error) {
        console.error("Failed to load reviews");
      }
    };
    getReviews();
  }, []);

  return (
    <main>
      <Hero onBookClick={() => {}} onRetreatsClick={() => {}} />
      <Welcome />
      <DiscoverNoprea onCardClick={() => {}} />
      
      {reviews.length > 0 && <ReviewCarousel reviews={reviews} />}
      
      <Gallery />
      <PlanYourStay />
    </main>
  );
}