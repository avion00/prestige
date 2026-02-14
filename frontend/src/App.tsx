import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import VisionMission from "./pages/VisionMission";
import PrincipalMessage from "./pages/PrincipalMessage";
import Leadership from "./pages/Leadership";
import Infrastructure from "./pages/Infrastructure";
import Academics from "./pages/Academics";
import Departments from "./pages/Departments";
import LearningPrograms from "./pages/LearningPrograms";
import AcademicCalendar from "./pages/AcademicCalendar";
import Admissions from "./pages/Admissions";
import FeeStructure from "./pages/FeeStructure";
import DocumentsRequired from "./pages/DocumentsRequired";
import AdmissionsFAQs from "./pages/AdmissionsFAQs";
import StudentLife from "./pages/StudentLife";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import News from "./pages/News";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import Sitemap from "./pages/Sitemap";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Home */}
          <Route path="/" element={<Index />} />
          
          {/* About Section */}
          <Route path="/about" element={<About />} />
          <Route path="/about/vision-mission" element={<VisionMission />} />
          <Route path="/about/principal-message" element={<PrincipalMessage />} />
          <Route path="/about/leadership" element={<Leadership />} />
          <Route path="/about/infrastructure" element={<Infrastructure />} />
          
          {/* Academics Section */}
          <Route path="/academics" element={<Academics />} />
          <Route path="/academics/departments" element={<Departments />} />
          <Route path="/academics/programs" element={<LearningPrograms />} />
          <Route path="/academics/calendar" element={<AcademicCalendar />} />
          
          {/* Admissions Section */}
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/admissions/fees" element={<FeeStructure />} />
          <Route path="/admissions/documents" element={<DocumentsRequired />} />
          <Route path="/admissions/faqs" element={<AdmissionsFAQs />} />
          
          {/* Student Life Section */}
          <Route path="/student-life" element={<StudentLife />} />
          <Route path="/student-life/events" element={<Events />} />
          
          {/* Other Pages */}
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Legal & Utility Pages */}
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/parent-corner" element={<NotFound />} />
          <Route path="/careers" element={<NotFound />} />
          <Route path="/alumni" element={<NotFound />} />
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
