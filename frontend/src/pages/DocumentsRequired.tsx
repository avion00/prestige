import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, CheckCircle, AlertCircle, Download, Upload, Camera, Folder, Shield, Clock, Star, Users, BookOpen, GraduationCap, Baby, School } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PageBanner from '@/components/common/PageBanner';
import SectionHeading from '@/components/common/SectionHeading';
import libraryImage from '@/assets/library.jpg';
import studentsImage from '@/assets/students-happy.jpg';
import classroomImage from '@/assets/classroom-modern.jpg';
import graduationImage from '@/assets/graduation.jpg';

const DocumentsRequired: React.FC = () => {
  const stats = [
    { value: '4', label: 'Document Categories' },
    { value: '15+', label: 'Required Documents' },
    { value: '2MB', label: 'Max File Size' },
    { value: '300', label: 'DPI Resolution' },
  ];

  const documentCategories = [
    {
      title: 'Student Documents',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      documents: [
        { name: 'Birth Certificate', description: 'Original and photocopy issued by Municipal Corporation', required: true },
        { name: 'Aadhar Card', description: 'Original and photocopy of student Aadhar card', required: true },
        { name: 'Passport Size Photographs', description: '6 recent passport size photos with white background', required: true },
        { name: 'Blood Group Certificate', description: 'Medical certificate mentioning blood group', required: true },
        { name: 'Medical Fitness Certificate', description: 'Recent medical fitness certificate from registered doctor', required: true },
        { name: 'Immunization Record', description: 'Complete vaccination/immunization record', required: false },
      ],
    },
    {
      title: 'Academic Documents',
      icon: BookOpen,
      color: 'from-green-500 to-emerald-500',
      documents: [
        { name: 'Transfer Certificate', description: 'Original TC from previous school (for Grade 2 onwards)', required: true },
        { name: 'Report Cards', description: 'Report cards of last 2 academic years', required: true },
        { name: 'Character Certificate', description: 'Conduct/Character certificate from previous school', required: true },
        { name: 'Migration Certificate', description: 'Required for Grade 11 admission from other boards', required: false },
        { name: 'Olympiad Certificates', description: 'Any academic achievement certificates', required: false },
        { name: 'Extra-curricular Certificates', description: 'Sports, arts, or other achievement certificates', required: false },
      ],
    },
    {
      title: 'Parent/Guardian Documents',
      icon: Shield,
      color: 'from-purple-500 to-pink-500',
      documents: [
        { name: 'Parent ID Proofs', description: 'Aadhar card/Passport/Voter ID of both parents', required: true },
        { name: 'Address Proof', description: 'Utility bill/Rental agreement/Property documents', required: true },
        { name: 'Parent Photographs', description: '2 passport size photos of each parent', required: true },
        { name: 'Marriage Certificate', description: 'Copy of marriage certificate', required: false },
        { name: 'Income Certificate', description: 'Required for scholarship applications', required: false },
        { name: 'Employment Proof', description: 'Salary slips or business proof', required: false },
      ],
    },
    {
      title: 'Special Category Documents',
      icon: Star,
      color: 'from-orange-500 to-red-500',
      documents: [
        { name: 'Caste Certificate', description: 'For SC/ST/OBC category applicants', required: false },
        { name: 'EWS Certificate', description: 'For Economically Weaker Section applicants', required: false },
        { name: 'Single Parent Declaration', description: 'Affidavit in case of single parent', required: false },
        { name: 'Special Needs Certificate', description: 'Medical certificate for differently-abled students', required: false },
        { name: 'Sibling Certificate', description: 'If sibling is studying in our school', required: false },
        { name: 'Defense/Government ID', description: 'For quota-based admissions', required: false },
      ],
    },
  ];

  const documentSpecs = [
    { spec: 'Photo Size', detail: '3.5cm x 4.5cm (Passport size)', icon: Camera },
    { spec: 'Photo Background', detail: 'Plain white background', icon: FileText },
    { spec: 'Document Format', detail: 'Original + 2 photocopies', icon: Folder },
    { spec: 'Scan Resolution', detail: '300 DPI or higher', icon: Star },
    { spec: 'File Format', detail: 'PDF or JPEG (max 2MB)', icon: FileText },
    { spec: 'File Naming', detail: 'StudentName_DocumentType', icon: Folder },
  ];

  const uploadSteps = [
    { step: 1, title: 'Login to Portal', description: 'Access the admission portal with your credentials' },
    { step: 2, title: 'Navigate to Documents', description: 'Go to "Document Upload" section in dashboard' },
    { step: 3, title: 'Select Document Type', description: 'Choose the document category from dropdown' },
    { step: 4, title: 'Upload Scanned Copy', description: 'Upload clear scan in PDF/JPEG format' },
    { step: 5, title: 'Verify & Submit', description: 'Review the uploaded file and confirm' },
    { step: 6, title: 'Track Status', description: 'Monitor verification status in your dashboard' },
  ];

  const gradeRequirements = [
    {
      title: 'Pre-Primary',
      subtitle: 'Nursery - UKG',
      icon: Baby,
      color: 'from-pink-500 to-rose-500',
      documents: ['Birth Certificate (mandatory)', 'Immunization Record', 'Parent ID Proofs', 'Address Proof', 'Photos'],
      note: 'No previous school records required',
    },
    {
      title: 'Primary & Middle',
      subtitle: 'Grade 1 - 8',
      icon: School,
      color: 'from-blue-500 to-indigo-500',
      documents: ['Transfer Certificate', 'Last 2 years Report Cards', 'Character Certificate', 'Birth Certificate', 'Photos'],
      note: 'TC must be countersigned by DEO',
    },
    {
      title: 'Secondary',
      subtitle: 'Grade 9 - 10',
      icon: BookOpen,
      color: 'from-green-500 to-teal-500',
      documents: ['Transfer Certificate', 'Report Cards', 'Character Certificate', 'Aadhar Card', 'Medical Certificate'],
      note: 'CBSE school TC preferred',
    },
    {
      title: 'Senior Secondary',
      subtitle: 'Grade 11 - 12',
      icon: GraduationCap,
      color: 'from-purple-500 to-violet-500',
      documents: ['Class 10 Marksheet', 'Migration Certificate', 'Stream Selection Form', 'Transfer Certificate', 'Photos'],
      note: 'Migration certificate required for inter-board transfers',
    },
  ];

  return (
    <Layout>
      <PageBanner
        title="Documents Required"
        subtitle="Complete checklist of documents needed for admission"
        breadcrumbs={[
          { label: 'Admissions', href: '/admissions' },
          { label: 'Documents Required' },
        ]}
        backgroundImage={libraryImage}
      />

      {/* Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Categories */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Document Checklist"
            subtitle="Ensure you have all required documents before starting the admission process"
            centered
          />
          
          <div className="grid md:grid-cols-2 gap-6">
            {documentCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-3xl overflow-hidden border border-border/50 hover:shadow-xl transition-all duration-300">
                  <div className={`bg-gradient-to-r ${category.color} p-5 flex items-center gap-4`}>
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white">{category.title}</h3>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3">
                      {category.documents.map((doc, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-3"
                        >
                          {doc.required ? (
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 flex-shrink-0 mt-0.5" />
                          )}
                          <div>
                            <p className="font-medium text-foreground">
                              {doc.name}
                              {doc.required && <span className="text-destructive text-sm ml-1">*</span>}
                            </p>
                            <p className="text-sm text-muted-foreground">{doc.description}</p>
                          </div>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 p-6 bg-primary/5 rounded-2xl flex items-start gap-4 border border-primary/20"
          >
            <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-foreground font-medium">Documents marked with * are mandatory</p>
              <p className="text-muted-foreground">
                All documents must be submitted in original for verification along with photocopies.
                Incomplete documents will delay the admission process.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Images Gallery */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[studentsImage, classroomImage, libraryImage, graduationImage].map((img, index) => (
              <motion.img
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                src={img}
                alt="Campus"
                className="w-full h-40 md:h-48 object-cover rounded-2xl"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Document Specifications & Upload */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Specifications */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-8 border border-border/50 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground">Document Specifications</h3>
              </div>
              <div className="space-y-3">
                {documentSpecs.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5 text-primary" />
                      <span className="text-muted-foreground">{item.spec}</span>
                    </div>
                    <span className="font-medium text-foreground">{item.detail}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Online Upload Steps */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-3xl p-8 border border-border/50 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground">Online Document Upload</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Follow these steps to upload documents through our online portal:
              </p>
              <div className="space-y-3">
                {uploadSteps.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
                      {item.step}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Grade-Specific Requirements */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Grade-Specific Requirements"
            subtitle="Additional documents required for specific grade levels"
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gradeRequirements.map((grade, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-xl transition-all duration-300 h-full">
                  <div className={`bg-gradient-to-r ${grade.color} p-5 text-white text-center`}>
                    <grade.icon className="w-10 h-10 mx-auto mb-2" />
                    <h4 className="font-serif text-lg font-bold">{grade.title}</h4>
                    <p className="text-white/80 text-sm">{grade.subtitle}</p>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-2 mb-4">
                      {grade.documents.map((doc, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-primary italic border-t border-border pt-3">
                      {grade.note}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Download className="w-16 h-16 text-white/80 mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Download Document Checklist
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Get the printable checklist to ensure you have all documents ready for admission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg">
                <Download size={18} />
                Download Checklist PDF
              </button>
              <Link
                to="/admissions"
                className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                Start Application
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default DocumentsRequired;
