import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  const projects = [
    {
      title: 'Tech Startup Branding Package',
      category: 'Branding & Design',
      image: 'https://images.pexels.com/photos/3803517/pexels-photo-3803517.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Complete brand identity including logo, business cards, and marketing materials for a innovative tech startup.',
      client: 'InnovateTech Solutions',
      deliverables: ['Logo Design', 'Business Cards', 'Letterhead', 'Brochure Design'],
    },
    {
      title: 'E-commerce Packaging Solution',
      category: 'Packaging',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Custom packaging design for an e-commerce fashion brand, featuring eco-friendly materials and stunning visuals.',
      client: 'StyleHub Fashion',
      deliverables: ['Custom Boxes', 'Shipping Labels', 'Thank You Cards', 'Tissue Paper'],
    },
    {
      title: 'Restaurant Menu & Marketing Kit',
      category: 'Printing',
      image: 'https://images.pexels.com/photos/3761208/pexels-photo-3761208.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Comprehensive printing solution including menus, flyers, and promotional materials for a premium restaurant.',
      client: 'Gourmet Garden Restaurant',
      deliverables: ['Menu Cards', 'Table Tents', 'Flyers', 'Loyalty Cards'],
    },
    {
      title: 'Corporate Event Materials',
      category: 'Printing & Branding',
      image: 'https://images.pexels.com/photos/3803517/pexels-photo-3803517.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Complete event branding including banners, name badges, brochures, and promotional items.',
      client: 'Global Business Summit',
      deliverables: ['Banners', 'Name Badges', 'Program Booklets', 'Branded Merchandise'],
    },
    {
      title: 'Medical Practice Branding',
      category: 'Branding & Printing',
      image: 'https://images.pexels.com/photos/3761509/pexels-photo-3761509.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Professional branding and printing solutions for a medical practice, including forms and patient materials.',
      client: 'HealthCare Plus Clinic',
      deliverables: ['Logo Design', 'Patient Forms', 'Prescription Pads', 'Appointment Cards'],
    },
    {
      title: 'Product Launch Campaign',
      category: 'Full Service',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'End-to-end solution for a product launch including packaging, marketing materials, and logistics support.',
      client: 'GreenTech Innovations',
      deliverables: ['Product Packaging', 'Marketing Collateral', 'Point-of-Sale Materials', 'Distribution Support'],
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'InnovateTech Solutions',
      rating: 5,
      text: 'R.N.R Print and Packers exceeded our expectations. The quality of their work and attention to detail is outstanding. Our brand identity looks professional and modern.',
    },
    {
      name: 'Michael Chen',
      company: 'StyleHub Fashion',
      rating: 5,
      text: 'The packaging solution they provided has significantly improved our customer unboxing experience. Our customers love the eco-friendly approach and beautiful design.',
    },
    {
      name: 'Emily Rodriguez',
      company: 'Gourmet Garden Restaurant',
      rating: 5,
      text: 'From concept to delivery, the team was professional and creative. Our new menus and marketing materials have helped increase our customer engagement.',
    },
  ];

  return (
    <div className="py-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore our successful projects and see how we've helped businesses transform 
            their brand presence with our printing and packaging solutions.
          </p>
          <div className="flex justify-center space-x-4 text-sm text-gray-500">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">All Projects</span>
            <span className="px-3 py-1 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-700 cursor-pointer transition-colors">Branding</span>
            <span className="px-3 py-1 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-700 cursor-pointer transition-colors">Printing</span>
            <span className="px-3 py-1 bg-gray-100 rounded-full hover:bg-blue-100 hover:text-blue-700 cursor-pointer transition-colors">Packaging</span>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-700 text-white px-3 py-1 rounded-full text-sm">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                <div className="mb-4">
                  <span className="text-sm font-medium text-gray-700">Client: </span>
                  <span className="text-sm text-blue-700">{project.client}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.deliverables.map((item, itemIndex) => (
                    <span
                      key={itemIndex}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <Star key={starIndex} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-blue-700">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-2">500+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-2">200+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-2">99%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-2">24h</div>
              <div className="text-gray-600">Average Turnaround</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's create something amazing together. Get in touch to discuss your printing 
            and packaging needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quote"
              className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-flex items-center justify-center space-x-2 group"
            >
              <span>Get Your Quote</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-colors duration-200 inline-flex items-center justify-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;