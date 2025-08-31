import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center mr-3">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-3xl font-bold">VegKart</span>
            </div>
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Fresh vegetables delivered to your doorstep. Supporting local farmers and promoting healthy living through sustainable agriculture.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-green-600 transition-all duration-200 group">
                <Facebook className="h-6 w-6 group-hover:scale-110 transition-transform duration-200" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-green-600 transition-all duration-200 group">
                <Twitter className="h-6 w-6 group-hover:scale-110 transition-transform duration-200" />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-green-600 transition-all duration-200 group">
                <Instagram className="h-6 w-6 group-hover:scale-110 transition-transform duration-200" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">Products</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">Farmers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">Blog</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-xl font-bold mb-6">Customer Support</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">Order Tracking</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">Returns</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">FAQs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-lg">Shipping Info</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="h-6 w-6 text-green-400 mr-4" />
                <span className="text-gray-300 text-lg">+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-6 w-6 text-green-400 mr-4" />
                <span className="text-gray-300 text-lg">hello@vegkart.com</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-green-400 mr-4 mt-1" />
                <span className="text-gray-300 text-lg leading-relaxed">123 Green Street, Organic Valley, Mumbai 400001</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-12" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-lg">
            © 2025 VegKart. All rights reserved.
          </p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200">Terms of Service</a>
            <a href="#" className="text-gray-300 hover:text-green-400 transition-colors duration-200">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}