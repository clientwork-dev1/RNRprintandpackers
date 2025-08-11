import React from 'react';
import { FileText, Package, Palette, Truck, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: FileText,
      title: 'Custom Printing Services',
      description: 'Professional printing solutions for all your business needs',
      features: [
        'Business Cards & Letterheads',
        'Brochures & Flyers',
        'Posters & Banners',
        'Labels & Stickers',
        'Catalogs & Booklets',
        'Invoice Books & Forms',
      ],
      image: 'https://images.pexels.com/photos/3761208/pexels-photo-3761208.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Package,
      title: 'Packaging Solutions',
      description: 'Innovative packaging that protects and promotes your products',
      features: [
        'Custom Boxes & Cartons',
        'Product Packaging',
        'Shipping Boxes',
        'Eco-Friendly Options',
        'Food Grade Packaging',
        'Retail Display Boxes',
      ],
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Palette,
      title: 'Branding & Design',
      description: 'Creative design services that make your brand stand out',
      features: [
        'Logo Design',
        'Brand Identity Development',
        'Marketing Materials',
        'Custom Illustrations',
        'Packaging Design',
        'Digital Assets',
      ],
      image: 'https://images.pexels.com/photos/3803517/pexels-photo-3803517.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Truck,
      title: 'Logistics & Delivery',
      description: 'Reliable logistics solutions to get your products where they need to go',
      features: [
        'Same Day Delivery',
        'Nationwide Shipping',
        'Express Services',
        'Bulk Order Handling',
        'Warehousing Solutions',
        'Order Tracking',
      ],
      image: 'https://images.pexels.com/photos/3787327/pexels-photo-3787327.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <div className="py-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive printing and packaging solutions designed to meet all your business needs. 
            From concept to delivery, we've got you covered.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  isEven ? '' : 'lg:grid-flow-col-dense'
                }`}
              >
                <div className={isEven ? '' : 'lg:col-start-2'}>
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                    <IconComponent className="h-8 w-8 text-blue-700" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-8">{service.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/quote"
                    className="inline-flex items-center space-x-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors group"
                  >
                    <span>Get Quote for This Service</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <div className={isEven ? '' : 'lg:col-start-1'}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-lg shadow-lg w-full h-96 object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to get your project completed professionally
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'Discuss your requirements and get expert advice' },
              { step: '02', title: 'Design & Quote', description: 'Receive design concepts and detailed pricing' },
              { step: '03', title: 'Production', description: 'Your project goes into our quality production process' },
              { step: '04', title: 'Delivery', description: 'Fast and reliable delivery to your location' },
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="bg-blue-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full">
                    <ArrowRight className="h-6 w-6 text-blue-300 mx-auto" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your printing and packaging needs. Our team is ready 
            to help bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quote"
              className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 inline-flex items-center justify-center space-x-2 group"
            >
              <span>Request Quote</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-blue-700 text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 hover:text-white transition-colors duration-200 inline-flex items-center justify-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;