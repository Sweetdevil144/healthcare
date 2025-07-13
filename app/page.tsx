"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Heart,
  Award,
  Users,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Star,
  Stethoscope,
  Shield,
  Zap,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-blue-100 healthcare-shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full healthcare-gradient flex items-center justify-center">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">
                  Dr. Anil Baid
                </h1>
                <p className="text-sm text-blue-600">MCh Urology</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-slate-700 hover:text-blue-600 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-slate-700 hover:text-blue-600 transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-slate-700 hover:text-blue-600 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("conditions")}
                className="text-slate-700 hover:text-blue-600 transition-colors"
              >
                Conditions
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-slate-700 hover:text-blue-600 transition-colors"
              >
                Contact
              </button>
              <Button className="healthcare-gradient text-white hover:opacity-90">
                <Phone className="h-4 w-4 mr-2" />
                Book Appointment
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-blue-100">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-left text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-left text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left text-slate-700 hover:text-blue-600 transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("conditions")}
                  className="text-left text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Conditions
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-left text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Contact
                </button>
                <Button className="healthcare-gradient text-white hover:opacity-90 w-full">
                  <Phone className="h-4 w-4 mr-2" />
                  Book Appointment
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`space-y-6 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
            >
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                  <Heart className="h-4 w-4 mr-2" />
                  Dedicated to your urinary health
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-slate-800 leading-tight">
                  Expert Urological Care with
                  <span className="text-blue-600"> Advanced Technology</span>
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed">
                  Dr. Anil Baid is a committed and academically driven urologist
                  with expertise in uro-oncology, reconstructive urology,
                  pediatric urology, and minimally invasive surgeries.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-[#f3f4f6] text-slate-800 hover:bg-[#e5e7eb] hover:text-slate-900 border border-slate-200"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  Book Consultation
                </Button>
                <Button
                  size="lg"
                  className="bg-blue-600 text-white hover:bg-blue-700"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call: 6393840514
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">15+</div>
                  <div className="text-sm text-slate-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">5000+</div>
                  <div className="text-sm text-slate-600">Patients Treated</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">20+</div>
                  <div className="text-sm text-slate-600">Awards Won</div>
                </div>
              </div>
            </div>

            <div
              className={`${
                isVisible ? "animate-slide-in-right" : "opacity-0"
              }`}
            >
              <div className="relative">
                <div className="absolute inset-0 healthcare-gradient rounded-3xl transform rotate-6 opacity-20"></div>
                <div className="relative bg-white rounded-3xl p-8 healthcare-shadow">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full healthcare-gradient flex items-center justify-center animate-float">
                        <Stethoscope className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-800">
                          Dr. Anil Baid
                        </h3>
                        <p className="text-blue-600">
                          MCh Urology, SGPGI Lucknow
                        </p>
                        <p className="text-sm text-slate-600">
                          All India Rank 5
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-slate-700">
                          MBBS - Grant Medical College, Mumbai
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-slate-700">
                          MS Surgery - KEM Hospital, Mumbai
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-slate-700">
                          MCh Urology - SGPGI, Lucknow
                        </span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-800 hover:bg-blue-200"
                      >
                        USI Member
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-800 hover:bg-blue-200"
                      >
                        AUA Member
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-800 hover:bg-blue-200"
                      >
                        EAU Member
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-16 px-4 bg-gradient-to-r from-blue-50 to-white"
      >
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 mb-4">
              <Shield className="h-4 w-4 mr-2" />
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Comprehensive Urological Care
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Advanced treatments using cutting-edge technology and minimally
              invasive techniques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Advanced Endourology",
                description:
                  "Expertise in laser and endoscopic management of kidney stones, ureteric stones, and prostate conditions (TURP, HoLEP).",
                icon: <Zap className="h-8 w-8 text-blue-600" />,
                features: [
                  "Laser Stone Surgery",
                  "TURP",
                  "HoLEP",
                  "Endoscopic Procedures",
                ],
              },
              {
                title: "Uro-Oncology",
                description:
                  "Comprehensive care for cancers of the kidney, bladder, prostate, and testis, including minimally invasive approaches.",
                icon: <Shield className="h-8 w-8 text-blue-600" />,
                features: [
                  "Kidney Cancer",
                  "Bladder Cancer",
                  "Prostate Cancer",
                  "Robotic Surgery",
                ],
              },
              {
                title: "Reconstructive Urology",
                description:
                  "Surgical correction of urethral strictures, hypospadias, and complex urinary tract injuries.",
                icon: <Heart className="h-8 w-8 text-blue-600" />,
                features: [
                  "Urethral Reconstruction",
                  "Hypospadias Repair",
                  "Trauma Surgery",
                  "Complex Repairs",
                ],
              },
              {
                title: "Pediatric Urology",
                description:
                  "Specialized treatment of congenital urological conditions in children.",
                icon: <Users className="h-8 w-8 text-blue-600" />,
                features: [
                  "PUJO Surgery",
                  "Posterior Urethral Valves",
                  "Undescended Testis",
                  "Congenital Anomalies",
                ],
              },
              {
                title: "Men's Health & Andrology",
                description:
                  "Comprehensive evaluation and treatment of male reproductive health issues.",
                icon: <Stethoscope className="h-8 w-8 text-blue-600" />,
                features: [
                  "Male Infertility",
                  "Erectile Dysfunction",
                  "Varicocele",
                  "Hormonal Issues",
                ],
              },
              {
                title: "Minimally Invasive Surgery",
                description:
                  "Laparoscopic and robotic approaches for faster recovery and better outcomes.",
                icon: <Star className="h-8 w-8 text-blue-600" />,
                features: [
                  "Laparoscopic Surgery",
                  "Robotic Surgery",
                  "Single Port Surgery",
                  "NOTES",
                ],
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="healthcare-card healthcare-shadow hover:shadow-lg transition-all duration-300 group"
              >
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-blue-50 group-hover:bg-blue-100 transition-colors">
                      {service.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl text-slate-800">
                        {service.title}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 mb-4">
                    {service.description}
                  </CardDescription>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-slate-700">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                <Award className="h-4 w-4 mr-2" />
                About Dr. Anil Baid
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                Excellence in Urological Care
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Dr. Anil Baid is a board-certified urologist with extensive
                clinical and surgical experience. He completed his MBBS from
                Grant Medical College & Sir JJ Hospital, Mumbai, and his MS in
                General Surgery from the prestigious Seth GS Medical College &
                KEM Hospital, Mumbai.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                He pursued his MCh in Urology from SGPGI, Lucknow, one of
                Northern India's most reputed super-specialty institutes, where
                he secured All India Rank 5 in the entrance exam. He is
                currently serving as an Assistant Professor in Urology.
              </p>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800">
                  Mission Statement
                </h3>
                <p className="text-slate-600 italic">
                  "To deliver compassionate, evidence-based, and comprehensive
                  urological care using the latest technology and surgical
                  advancements, with a commitment to clinical excellence,
                  patient education, and ethical medical practice."
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800">
                  Vision Statement
                </h3>
                <p className="text-slate-600 italic">
                  "To be recognized as a leading center for advanced urology and
                  minimally invasive surgery in India, driven by innovation,
                  academic leadership, and a patient-first approach."
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">
                    Why Choose Dr. Anil Baid?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    "Trained at prestigious medical institutions in India",
                    "Expertise in minimally invasive and robotic surgery",
                    "Compassionate, patient-focused care",
                    "Active member of USI, AUA, and EAU",
                    "Academic leadership as Assistant Professor",
                  ].map((point, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-slate-700">{point}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">
                    Professional Memberships
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    <span className="text-slate-700">
                      Urological Society of India (USI)
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    <span className="text-slate-700">
                      American Urological Association (AUA)
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    <span className="text-slate-700">
                      European Association of Urology (EAU)
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Conditions Section */}
      <section
        id="conditions"
        className="py-16 px-4 bg-gradient-to-r from-blue-50 to-white"
      >
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 mb-4">
              <Heart className="h-4 w-4 mr-2" />
              Conditions We Treat
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Common Urological Conditions
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Patient-friendly explanations of symptoms, diseases, and
              treatments
            </p>
          </div>

          <Tabs defaultValue="kidney-stones" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
              <TabsTrigger value="kidney-stones">Kidney Stones</TabsTrigger>
              <TabsTrigger value="bph">Enlarged Prostate</TabsTrigger>
              <TabsTrigger value="bladder-cancer">Bladder Cancer</TabsTrigger>
              <TabsTrigger value="kidney-cancer">Kidney Cancer</TabsTrigger>
            </TabsList>

            <TabsContent value="kidney-stones" className="mt-8">
              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800">
                    Kidney & Urinary Stone Disease
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Symptoms:
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        "Severe back or side pain",
                        "Burning during urination",
                        "Blood in urine",
                        "Frequent urge to urinate",
                        "Nausea or vomiting",
                      ].map((symptom, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4 text-red-500" />
                          <span className="text-slate-700">{symptom}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Disease:
                    </h3>
                    <p className="text-slate-600">
                      Stones form in the kidney or urinary tract due to
                      dehydration, infections, or dietary factors. They may
                      block urine flow or cause pain and infection.
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Treatment:
                    </h3>
                    <div className="space-y-2">
                      {[
                        "Small stones may pass with medicines and fluids",
                        "Larger stones are treated with laser or endoscopic surgery (no cuts)",
                        "Complex stones may need PCNL or RIRS procedures",
                      ].map((treatment, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-slate-700">{treatment}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bph" className="mt-8">
              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800">
                    Benign Prostatic Hyperplasia (BPH)
                  </CardTitle>
                  <CardDescription className="text-lg">
                    (Enlarged Prostate)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Symptoms:
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        "Weak urine flow",
                        "Frequent or urgent urination",
                        "Difficulty starting or stopping urine",
                        "Getting up often at night to urinate",
                      ].map((symptom, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4 text-red-500" />
                          <span className="text-slate-700">{symptom}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Disease:
                    </h3>
                    <p className="text-slate-600">
                      With age, the prostate gland enlarges and presses against
                      the urethra, causing difficulty in passing urine.
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Treatment:
                    </h3>
                    <div className="space-y-2">
                      {[
                        "Medications to shrink or relax the prostate",
                        "Advanced surgical options like TURP or HoLEP for long-term relief",
                      ].map((treatment, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-slate-700">{treatment}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bladder-cancer" className="mt-8">
              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800">
                    Urinary Bladder Cancer
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Symptoms:
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        "Blood in urine (painless)",
                        "Burning while urinating",
                        "Frequent urination or urgency",
                        "Lower abdominal discomfort",
                      ].map((symptom, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4 text-red-500" />
                          <span className="text-slate-700">{symptom}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Disease:
                    </h3>
                    <p className="text-slate-600">
                      Cancer may develop in the bladder lining, often linked to
                      smoking or chemical exposure.
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Treatment:
                    </h3>
                    <div className="space-y-2">
                      {[
                        "Early-stage cancers: TURBT (removal via endoscope) and intravesical therapy",
                        "Advanced cases: radical cystectomy (bladder removal), with reconstruction",
                        "May include chemotherapy or immunotherapy",
                      ].map((treatment, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-slate-700">{treatment}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="kidney-cancer" className="mt-8">
              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800">
                    Kidney Cancer
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Symptoms:
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        "Blood in urine",
                        "Flank pain or a mass in the side",
                        "Unexplained weight loss or fever",
                        "Fatigue",
                      ].map((symptom, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4 text-red-500" />
                          <span className="text-slate-700">{symptom}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Disease:
                    </h3>
                    <p className="text-slate-600">
                      Kidney cancer usually forms in the kidney's filtering
                      units and may spread if untreated.
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">
                      Treatment:
                    </h3>
                    <div className="space-y-2">
                      {[
                        "Partial or radical nephrectomy (removal of part or whole kidney)",
                        "Can be done via laparoscopic or robotic surgery",
                        "In some cases, targeted therapy or immunotherapy is used",
                      ].map((treatment, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-slate-700">{treatment}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 mb-4">
              <Award className="h-4 w-4 mr-2" />
              Awards & Recognition
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Academic Excellence & Achievements
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="healthcare-card healthcare-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-slate-800">
                  Quiz Competitions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "NSUSICON 2022: 1st Prize",
                  "Uro-Oncology Masterclass 2022: 1st Runner up",
                  "USICON 2023: 2nd Runner up",
                  "Pediatric Neuro-urology 2023: 1st Runner up",
                ].map((award, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-slate-700">{award}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="healthcare-card healthcare-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-slate-800">
                  Paper Presentations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "NZUSICON 2022: 1st Prize in moderated session",
                  "SPUCON 2022: 1st Prize",
                  "Pediatric Urology Conference: 1st Runner up",
                  "UAUCON 2023: 1st Runner up",
                ].map((award, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-slate-700">{award}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="healthcare-card healthcare-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-slate-800">
                  Special Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "9th Rank USI International Fellowship",
                  "Resident Talk NZUSICON 2022",
                  "Kanpur City Chapter Awardee UAUCON",
                  "Multiple Research Publications",
                ].map((award, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-slate-700">{award}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-16 px-4 bg-gradient-to-r from-blue-50 to-white"
      >
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 mb-4">
              <Phone className="h-4 w-4 mr-2" />
              Contact Us
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Schedule Your Consultation
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Take the first step towards better urological health
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">
                    Get in Touch
                  </CardTitle>
                  <CardDescription>
                    Ready to schedule your appointment?
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-blue-50">
                      <Phone className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">Phone</p>
                      <p className="text-slate-600">6393840514</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-blue-50">
                      <Mail className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">Email</p>
                      <p className="text-slate-600">
                        dr.anilbaid@healthcare.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-blue-50">
                      <MapPin className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">Location</p>
                      <p className="text-slate-600">Advanced Urology Center</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">
                    Office Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Monday - Friday</span>
                    <span className="text-slate-600">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Saturday</span>
                    <span className="text-slate-600">9:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Sunday</span>
                    <span className="text-slate-600">Emergency Only</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="healthcare-card healthcare-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">
                    Why Choose Us?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    "Expert urological care with advanced technology",
                    "Minimally invasive surgical techniques",
                    "Comprehensive treatment for all urological conditions",
                    "Patient-centered approach with compassionate care",
                    "Academic excellence and research-driven practice",
                  ].map((reason, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-slate-700">{reason}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="space-y-4">
                <Button
                  size="lg"
                  className="w-full healthcare-gradient text-white hover:opacity-90"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  Book Appointment Online
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full bg-blue-600 text-white hover:bg-blue-700"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now: 6393840514
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 rounded-full healthcare-gradient flex items-center justify-center">
                  <Stethoscope className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Dr. Anil Baid</h3>
                  <p className="text-blue-400">MCh Urology</p>
                </div>
              </div>
              <p className="text-slate-300 mb-4">
                Dedicated to providing comprehensive urological care with
                advanced technology and compassionate service.
              </p>
              <div className="flex space-x-2">
                <Badge variant="secondary">USI</Badge>
                <Badge variant="secondary">AUA</Badge>
                <Badge variant="secondary">EAU</Badge>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection("home")}
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("conditions")}
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  Conditions
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-blue-400" />
                  <span className="text-slate-300">6393840514</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-400" />
                  <span className="text-slate-300">
                    dr.anilbaid@healthcare.com
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-400" />
                  <span className="text-slate-300">
                    Advanced Urology Center
                  </span>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-slate-700" />

          <div className="text-center text-slate-400">
            <p>
              &copy; 2024 Dr. Anil Baid - All rights reserved. | Dedicated to
              your urinary health.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
