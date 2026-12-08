import { Route, PackageCheck, Warehouse, Truck, BarChart, MapPin, Timer } from 'lucide-react';
import IndustryLayout from '../../components/IndustryLayout';
import { getRelatedIndustries } from '../../lib/industries';

const services = [
  {
    icon: Truck,
    title: 'Transport Management Systems',
    description: 'Route optimization, carrier management, and real-time shipment tracking built for scale.',
    features: ['AI Route Optimization', 'Carrier Selection & Rate Shopping', 'Real-time Shipment Visibility', 'Freight Audit & Payment'],
  },
  {
    icon: Warehouse,
    title: 'Warehouse Management',
    description: 'Slotting, picking, and inventory accuracy powered by automation and barcode/RFID tracking.',
    features: ['Wave & Batch Picking', 'RFID & Barcode Workflows', 'Labor Management', 'Cycle Count Automation'],
  },
  {
    icon: PackageCheck,
    title: 'Supply Chain Visibility',
    description: 'End-to-end control tower with predictive ETAs, exception alerts, and vendor portals.',
    features: ['Predictive ETA Engine', 'Exception Management', 'Vendor & Supplier Portals', 'Multi-erp Order Orchestration'],
  },
];

const challenges = [
  {
    icon: Timer,
    title: 'Tight Delivery Windows',
    description: 'Rising customer expectations for same-day and next-day delivery with slim margins for error.',
  },
  {
    icon: MapPin,
    title: 'Low Route Efficiency',
    description: 'Manual route planning that wastes fuel, misses delivery windows, and scales poorly with volume.',
  },
  {
    icon: BarChart,
    title: 'Demand Volatility',
    description: 'Seasonal spikes and volatile demand that break static capacity planning and inflate holding costs.',
  },
  {
    icon: Route,
    title: 'Fragmented Systems',
    description: 'TMS, WMS, and ERP silos that hide costs and block a single source of truth for operations.',
  },
];

const solutions = [
  {
    title: 'Control Tower Platform',
    description: 'A single pane of glass across TMS, WMS, and ERP with live shipment status, predictive ETAs, and automated exception workflows.',
  },
  {
    title: 'AI Route & Load Optimization',
    description: 'Dynamic routing that cuts fuel and delivery costs by up to 25% while improving on-time performance.',
  },
  {
    title: 'Predictive Demand Planning',
    description: 'Forecasting with 92%+ accuracy that aligns warehouse capacity, labor, and inventory to real demand.',
  },
  {
    title: 'Last-Mile Delivery Suite',
    description: 'Driver apps, proof-of-delivery, live customer notifications, and delivery-window promises customers can trust.',
  },
];

const metrics = [
  { value: '25%', label: 'Lower Transport Costs' },
  { value: '99.5%', label: 'On-Time Delivery' },
  { value: '30%', label: 'Less Inventory Holding' },
  { value: '<200ms', label: 'Exception Alerts' },
];

const faqs = [
  {
    question: 'Can you integrate with our existing TMS and WMS?',
    answer: 'Yes. We specialize in layering visibility and optimization on top of existing TMS, WMS, and ERP systems via API-first integration, so you keep your systems of record and gain a unified control tower.',
  },
  {
    question: 'How fast can a route optimization solution go live?',
    answer: 'Most route optimization deployments go live in 6-8 weeks. We start with a pilot region to prove savings, then scale to the full network.',
  },
  {
    question: 'Do you support last-mile delivery operations?',
    answer: 'Yes. The last-mile suite covers driver apps, proof-of-delivery, live customer notifications, and dynamic delivery-window promises.',
  },
  {
    question: 'How do you handle peak season surges?',
    answer: 'Predictive demand planning aligns labor and capacity ahead of peak, and cloud-native infrastructure scales elastically so performance holds during surges.',
  },
];

export default function Logistics() {
  return (
    <IndustryLayout
      title="Logistics & Supply Chain"
      pageTitle="Logistics & Supply Chain Technology Solutions | ELSxGlobal"
      description="Transport management, warehouse automation, supply chain visibility, and last-mile delivery solutions that cut costs and improve on-time performance for logistics operators."
      keywords={['Logistics Technology', 'Supply Chain Solutions', 'Transport Management System', 'Warehouse Management', 'Route Optimization', 'Last Mile Delivery', 'Supply Chain Visibility', 'Fleet Management', 'Predictive ETA', 'Control Tower']}
      heroImage="https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
      heroImageAlt="Container trucks and logistics operations at a distribution terminal"
      accentColor="blue"
      tagline="Run leaner, deliver faster. AI-driven route optimization, warehouse automation, and end-to-end supply chain visibility built for operators who move at freight speed."
      services={services}
      challenges={challenges}
      solutions={solutions}
      metrics={metrics}
      faqs={faqs}
      relatedIndustries={getRelatedIndustries('/industries/logistics')}
      ctaTitle="Optimize Your Supply Chain"
      ctaDescription="Partner with us to cut transport costs, automate warehouses, and give your customers delivery promises you can keep."
      ctaButtonText="Schedule Consultation"
      targetIndustry="Logistics and Supply Chain"
    />
  );
}
