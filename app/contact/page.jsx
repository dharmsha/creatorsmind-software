import ContactForm from '@/components/ContactForm';
import { Mail, Phone, MapPin } from 'lucide-react';

// This is a Server Component
export default function ContactPage() {
  // Server action for form submission
  async function handleFormSubmit(formData) {
    'use server';
    
    // In a real application, you would:
    // 1. Save to database (Firebase/Firestore)
    // 2. Send email notification
    // 3. Return success/error
    
    console.log('Form data received:', formData);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { success: true, message: 'Form submitted successfully!' };
  }

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1>Get in <span className="text-blue-600">Touch</span></h1>
          <p className="text-gray-600 text-lg mt-4">
            Have a project in mind? Lets discuss how we can help bring your ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Phone className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Mail className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-gray-600">contact@sanitysoftwares.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Office</h3>
                  <p className="text-gray-600">123 Tech Street, San Francisco, CA 94107</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <h3 className="mb-4">Why Choose Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  <span>Fast response time (within 24 hours)</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  <span>Transparent pricing with no hidden fees</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  <span>Dedicated project manager for each client</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div>
            {/* Client Component with form */}
            <ContactForm onSubmit={handleFormSubmit} />
          </div>
        </div>
      </div>
    </section>
  );
}