/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useState} from 'react';
import {CollectionDetailModal} from './components/CollectionDetailModal';
import {CollectionsLookbook} from './components/CollectionsLookbook';
import {ConsultationModal} from './components/ConsultationModal';
import {DesignProcess} from './components/DesignProcess';
import {ErrorBoundary} from './components/ErrorBoundary';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {InvestmentEstimator} from './components/InvestmentEstimator';
import {Navbar} from './components/Navbar';
import {TestimonialsPress} from './components/TestimonialsPress';
import {TransformationSlider} from './components/TransformationSlider';
import type {CollectionItem, ConsultationPrefill} from './data/luxuryCatalog';

export default function App() {
  const [selectedCollection, setSelectedCollection] =
    useState<CollectionItem | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationPrefill, setConsultationPrefill] =
    useState<ConsultationPrefill | null>(null);

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleOpenConsultation = useCallback(
    (prefill?: ConsultationPrefill) => {
      setConsultationPrefill(prefill ?? null);
      setConsultationOpen(true);
    },
    []
  );

  return (
    <div className="min-h-screen bg-[#F9F7F3] text-[#1C1B19]">
      <Navbar
        onOpenConsultation={() => handleOpenConsultation()}
        onNavigate={handleNavigate}
      />

      <main>
        <ErrorBoundary sectionName="Hero Showcase">
          <HeroSection
            onExploreCollections={() => handleNavigate('collections')}
            onOpenEstimator={() => handleNavigate('estimator')}
          />
        </ErrorBoundary>

        <ErrorBoundary sectionName="Curated Collections & Lookbook">
          <CollectionsLookbook onInspectItem={setSelectedCollection} />
        </ErrorBoundary>

        <ErrorBoundary sectionName="Space Transformation Slider">
          <TransformationSlider />
        </ErrorBoundary>

        <ErrorBoundary sectionName="Signature Design Process">
          <DesignProcess />
        </ErrorBoundary>

        <ErrorBoundary sectionName="Interior Investment Estimator">
          <InvestmentEstimator
            onLockEstimate={(prefill) => handleOpenConsultation(prefill)}
          />
        </ErrorBoundary>

        <ErrorBoundary sectionName="Client Testimonials & Press">
          <TestimonialsPress />
        </ErrorBoundary>
      </main>

      <Footer
        onOpenConsultation={() => handleOpenConsultation()}
        onNavigate={handleNavigate}
      />

      <CollectionDetailModal
        item={selectedCollection}
        onClose={() => setSelectedCollection(null)}
        onInquire={(prefill) => handleOpenConsultation(prefill)}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        prefill={consultationPrefill}
        onClose={() => setConsultationOpen(false)}
      />
    </div>
  );
}
