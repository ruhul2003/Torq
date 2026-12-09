"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TelemetryStrip from "@/components/TelemetryStrip";
import VehicleShowcase from "@/components/VehicleShowcase";
import HireShowcaseSection from "@/components/HireShowcaseSection";
import PartsShowcaseSection from "@/components/PartsShowcaseSection";
import InteractiveDriveMode from "@/components/InteractiveDriveMode";
import LuxuryServices from "@/components/LuxuryServices";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";
import PreorderModal from "@/components/PreorderModal";
import HireModal from "@/components/HireModal";

// New Luxury Features
import Vehicle360Viewer from "@/components/Vehicle360Viewer";
import EngineSoundSimulator from "@/components/EngineSoundSimulator";
import WindTunnelSimulator from "@/components/WindTunnelSimulator";
import TelemetryDiagnostics from "@/components/TelemetryDiagnostics";
import LaunchControlTimer from "@/components/LaunchControlTimer";
import VipMembershipCard from "@/components/VipMembershipCard";
import RangeWeatherSimulator from "@/components/RangeWeatherSimulator";
import CabinMaterialStudio from "@/components/CabinMaterialStudio";
import GlobalLogisticsTracker from "@/components/GlobalLogisticsTracker";
import WheelBrakeCustomizer from "@/components/WheelBrakeCustomizer";
import FinancingCalculator from "@/components/FinancingCalculator";
import LapRecordsLeaderboard from "@/components/LapRecordsLeaderboard";
import VehicleCompareModal from "@/components/VehicleCompareModal";
import TrackDriveBookingModal from "@/components/TrackDriveBookingModal";
import ConciergeChatModal from "@/components/ConciergeChatModal";
import FloatingQuickDock from "@/components/FloatingQuickDock";
import PaintLiveryStudio from "@/components/PaintLiveryStudio";
import ChargingNetworkSection from "@/components/ChargingNetworkSection";
import HeritageTimeline from "@/components/HeritageTimeline";
import ShowroomDirectory from "@/components/ShowroomDirectory";
import ConciergeFaq from "@/components/ConciergeFaq";
import AcousticCabinVisualizer from "@/components/AcousticCabinVisualizer";
import SectionReveal from "@/components/SectionReveal";
import LuxuryMarquee from "@/components/LuxuryMarquee";
import FleetCompareStrip from "@/components/FleetCompareStrip";
import DynoPowerCurve from "@/components/DynoPowerCurve";
import BatteryThermalMonitor from "@/components/BatteryThermalMonitor";
import SuspensionVisualizer from "@/components/SuspensionVisualizer";
import CarbonWeaveExplorer from "@/components/CarbonWeaveExplorer";
import CollectorTestimonialsCarousel from "@/components/CollectorTestimonialsCarousel";
import ConciergeAppointmentModal from "@/components/ConciergeAppointmentModal";
import BrakeThermalGauge from "@/components/BrakeThermalGauge";
import SteeringTelemetryWidget from "@/components/SteeringTelemetryWidget";
import DeliveryCountdownBanner from "@/components/DeliveryCountdownBanner";
import WarrantyCoverageMatrix from "@/components/WarrantyCoverageMatrix";
import ConciergeSpeedDial from "@/components/ConciergeSpeedDial";
import AudioExhaustToggle from "@/components/AudioExhaustToggle";
import AeroDownforceMeter from "@/components/AeroDownforceMeter";
import BespokeStitchPreview from "@/components/BespokeStitchPreview";
import TrackTelemetryStrip from "@/components/TrackTelemetryStrip";
import AccelerationCurveChart from "@/components/AccelerationCurveChart";
import CockpitDisplayModes from "@/components/CockpitDisplayModes";
import AtelierCraftStats from "@/components/AtelierCraftStats";
import EscrowProtectionBanner from "@/components/EscrowProtectionBanner";
import TireCompoundSelector from "@/components/TireCompoundSelector";
import AmbientLightingPreview from "@/components/AmbientLightingPreview";
import PrivateJetTransferCard from "@/components/PrivateJetTransferCard";
import HeritageBadgeRibbon from "@/components/HeritageBadgeRibbon";
import KeyFobCustomizer from "@/components/KeyFobCustomizer";
import DriverTelemetrySummary from "@/components/DriverTelemetrySummary";
import DriveModeComparisonTable from "@/components/DriveModeComparisonTable";
import RegenerativeBrakingGauge from "@/components/RegenerativeBrakingGauge";
import ActiveSpoilerAngles from "@/components/ActiveSpoilerAngles";
import TelemetryAlertToastDemo from "@/components/TelemetryAlertToastDemo";
import CeramicPaintProtection from "@/components/CeramicPaintProtection";
import TrackLapSectorBar from "@/components/TrackLapSectorBar";
import ShowroomConciergeHours from "@/components/ShowroomConciergeHours";
import OemWarrantySeal from "@/components/OemWarrantySeal";
import LuxuryNewsletterBanner from "@/components/LuxuryNewsletterBanner";
import PowerDistributionRing from "@/components/PowerDistributionRing";

export default function HomePage() {
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedHireCar, setSelectedHireCar] = useState(null);

  const handleOpenReserve = (vehicle = null) => {
    if (vehicle) {
      setSelectedVehicle(typeof vehicle === "object" ? vehicle.id : vehicle);
    }
    setIsReserveModalOpen(true);
  };

  const handleOpenHire = (car = null) => {
    setSelectedHireCar(car);
    setIsHireModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#060709] text-neutral-900 dark:text-white transition-colors duration-300">
      {/* Navigation */}
      <Navbar onOpenReserve={() => handleOpenReserve()} />

      {/* Luxury Showroom Hero */}
      <HeroSection onOpenReserve={() => handleOpenReserve()} />

      {/* Client Guarantees & White-Glove Logistics Strip */}
      <TelemetryStrip />

      {/* Certified Heritage Badge Ribbon */}
      <HeritageBadgeRibbon />

      {/* Continuous Luxury Partner Marquee */}
      <LuxuryMarquee />

      {/* Fleet Key Performance Metrics */}
      <FleetCompareStrip />

      {/* 360° Virtual Turntable Studio */}
      <Vehicle360Viewer />

      {/* Car Hiring Concierge Showcase */}
      <HireShowcaseSection onOpenHire={handleOpenHire} />

      {/* Dynamic Engine & Powertrain Sound Synthesizer */}
      <EngineSoundSimulator />

      {/* Certified OEM Car Parts Showcase */}
      <PartsShowcaseSection />

      {/* Featured Luxury Car Inventory */}
      <VehicleShowcase onOpenReserve={handleOpenReserve} />

      {/* Computational Wind Tunnel Simulation */}
      <WindTunnelSimulator />

      {/* Dynamic Driving Calibration */}
      <InteractiveDriveMode />

      {/* Chassis Dynamometer Torque Curve */}
      <SectionReveal>
        <DynoPowerCurve />
      </SectionReveal>

      {/* Solid-State Dielectric Thermal Core */}
      <SectionReveal>
        <BatteryThermalMonitor />
      </SectionReveal>

      {/* Adaptive Hydraulic Suspension Geometry */}
      <SectionReveal>
        <SuspensionVisualizer />
      </SectionReveal>

      {/* Autoclave Monocoque Carbon Layup */}
      <SectionReveal>
        <CarbonWeaveExplorer />
      </SectionReveal>

      {/* Real-World Climatic Range Simulator */}
      <RangeWeatherSimulator />

      {/* Bespoke Interior Atelier Studio */}
      <SectionReveal>
        <CabinMaterialStudio />
      </SectionReveal>

      {/* Hand-Sewn Contrast Stitching Preview */}
      <SectionReveal>
        <BespokeStitchPreview />
      </SectionReveal>

      {/* Paint-to-Sample Bespoke Livery Studio */}
      <SectionReveal>
        <PaintLiveryStudio />
      </SectionReveal>

      {/* Spatial Acoustic Cockpit Mastering */}
      <SectionReveal>
        <AcousticCabinVisualizer />
      </SectionReveal>

      {/* Exhaust Valve Sound Mode Control */}
      <SectionReveal>
        <AudioExhaustToggle />
      </SectionReveal>

      {/* Active Ground Effect Downforce Meter */}
      <SectionReveal>
        <AeroDownforceMeter />
      </SectionReveal>

      {/* Carbon Ceramic Brake Thermal Window */}
      <SectionReveal>
        <BrakeThermalGauge />
      </SectionReveal>

      {/* Steering Angle & Lateral G Telemetry */}
      <SectionReveal>
        <SteeringTelemetryWidget />
      </SectionReveal>

      {/* Instantaneous Sprint Acceleration Curve */}
      <SectionReveal>
        <AccelerationCurveChart />
      </SectionReveal>

      {/* OLED Digital Driver Display Modes */}
      <SectionReveal>
        <CockpitDisplayModes />
      </SectionReveal>

      {/* 64-Color Cabin Ambient Lighting Mood */}
      <SectionReveal>
        <AmbientLightingPreview />
      </SectionReveal>

      {/* Bespoke Forged Carbon Key Fob */}
      <SectionReveal>
        <KeyFobCustomizer />
      </SectionReveal>

      {/* Track Tire Compound Grip Calibration */}
      <SectionReveal>
        <TireCompoundSelector />
      </SectionReveal>

      {/* Drive Mode Performance Matrix */}
      <SectionReveal>
        <DriveModeComparisonTable />
      </SectionReveal>

      {/* Quad-Motor Power Distribution Ring */}
      <SectionReveal>
        <PowerDistributionRing />
      </SectionReveal>

      {/* Kinetic Energy Regenerative Braking */}
      <SectionReveal>
        <RegenerativeBrakingGauge />
      </SectionReveal>

      {/* Active Rear Wing Attack Angles */}
      <SectionReveal>
        <ActiveSpoilerAngles />
      </SectionReveal>

      {/* Nano-Ceramic Paint Armor */}
      <SectionReveal>
        <CeramicPaintProtection />
      </SectionReveal>

      {/* Live Chassis Telemetry Diagnostics */}
      <TelemetryDiagnostics />

      {/* Forged Wheels & Ceramic Calipers Customizer */}
      <WheelBrakeCustomizer />

      {/* 800V Ultra-Rapid Charging Network */}
      <SectionReveal>
        <ChargingNetworkSection />
      </SectionReveal>

      {/* 0-60 Launch Control Benchmark */}
      <LaunchControlTimer />

      {/* Bespoke Lease & Acquisition Estimator */}
      <FinancingCalculator />

      {/* Certified Circuit Lap Telemetry Leaderboard */}
      <LapRecordsLeaderboard />

      {/* Circuit Telemetry Strip */}
      <TrackTelemetryStrip />

      {/* Transponder Sector Splits Summary */}
      <SectionReveal>
        <DriverTelemetrySummary />
      </SectionReveal>

      {/* Nordschleife Sector Distribution */}
      <TrackLapSectorBar />

      {/* Q1 Allocation Countdown Banner */}
      <DeliveryCountdownBanner />

      {/* Atelier Craftsmanship Metrics */}
      <AtelierCraftStats />

      {/* Engineering Lineage Timeline */}
      <SectionReveal>
        <HeritageTimeline />
      </SectionReveal>

      {/* Worldwide Flagship Salons */}
      <SectionReveal>
        <ShowroomDirectory />
      </SectionReveal>

      {/* Global Enclosed Freight & Cargo Radar */}
      <GlobalLogisticsTracker />

      {/* Syndicate Holographic VIP Membership Card */}
      <VipMembershipCard />

      {/* Ownership Assurance Tiers */}
      <SectionReveal>
        <WarrantyCoverageMatrix />
      </SectionReveal>

      {/* Swiss Tier-1 Escrow Protection Banner */}
      <EscrowProtectionBanner />

      {/* Factory 3-Year OEM Warranty Seal */}
      <OemWarrantySeal />

      {/* Live Concierge Alert Preview */}
      <TelemetryAlertToastDemo />

      {/* FBO Private Aviation Tarmac Handover */}
      <PrivateJetTransferCard />

      {/* Luxury Purchase Experience */}
      <LuxuryServices />

      {/* Quick Concierge Speed Dial */}
      <ConciergeSpeedDial />

      {/* Global Concierge Desk Hours */}
      <ShowroomConciergeHours />

      {/* Press & Collector Appraisals */}
      <ReviewsSection />

      {/* Owner Chronicles Carousel */}
      <SectionReveal>
        <CollectorTestimonialsCarousel />
      </SectionReveal>

      {/* Client Concierge FAQ */}
      <SectionReveal>
        <ConciergeFaq />
      </SectionReveal>

      {/* Syndicate Dispatch Newsletter */}
      <SectionReveal>
        <LuxuryNewsletterBanner />
      </SectionReveal>

      {/* Footer */}
      <Footer onOpenReserve={() => setIsAppointmentModalOpen(true)} />

      {/* Modals & Drawers */}
      <ConciergeAppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
      />
      <PreorderModal
        isOpen={isReserveModalOpen}
        initialModel={selectedVehicle}
        onClose={() => setIsReserveModalOpen(false)}
      />

      <HireModal
        isOpen={isHireModalOpen}
        car={selectedHireCar}
        onClose={() => setIsHireModalOpen(false)}
      />

      <VehicleCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
      />

      <TrackDriveBookingModal
        isOpen={isTrackModalOpen}
        onClose={() => setIsTrackModalOpen(false)}
      />

      <ConciergeChatModal
        isOpen={isChatModalOpen}
        onClose={() => setIsChatModalOpen(false)}
      />

      {/* Floating Quick Action Dock */}
      <FloatingQuickDock
        onOpenChat={() => setIsChatModalOpen(true)}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onOpenTrack={() => setIsTrackModalOpen(true)}
      />
    </div>
  );
}
