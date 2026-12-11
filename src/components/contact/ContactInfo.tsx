import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE } from "@/lib/site";

export function ContactInfo() {
  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="space-y-14">
        {/* Call Us */}
        <div className="flex items-start gap-4">
        <div className="w-20 h-20 bg-maroon rounded-full flex items-center justify-center flex-shrink-0">
          <Phone className="w-10 h-10 text-white" />
        </div>
        <div>
          <h3 className="font-display font-bold text-2xl text-gray-900 mb-1">Call Us</h3>
          <p className="text-gray-600 text-sm mb-2">Mon-Fri from 9am to 5pm MST</p>
          <a href={SITE.phoneHref} className="text-xl font-bold text-maroon hover:underline">
            {SITE.phoneDisplay}
          </a>
        </div>
        </div>

        {/* Email Us */}
        <div className="flex items-start gap-4">
        <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
          <Mail className="w-10 h-10 text-white" />
        </div>
        <div>
          <h3 className="font-display font-bold text-2xl text-gray-900 mb-1">Email Us</h3>
          <p className="text-gray-600 text-sm mb-2">We'll respond within 24 hours</p>
          <a href={`mailto:${SITE.email}`} className="text-lg font-medium text-maroon hover:underline break-all">
            {SITE.email}
          </a>
        </div>
        </div>

        {/* Visit Our Office */}
        <div className="flex items-start gap-4">
        <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
          <MapPin className="w-10 h-10 text-white" />
        </div>
        <div>
          <h3 className="font-display font-bold text-2xl text-gray-900 mb-1">Visit Our Office</h3>
          <p className="text-gray-600 text-sm mb-2">Tempe, Arizona</p>
          <p className="text-lg font-medium text-maroon mb-1">{SITE.address.street}</p>
          <p className="text-lg font-medium text-maroon">{SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}</p>
        </div>
        </div>
      </div>

      {/* Business Hours Card */}
      <div className="mt-auto bg-gray-50 rounded-lg p-6 border border-gray-200">
        <div className="flex items-start gap-4">
          <Clock className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">Business Hours</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Monday - Thursday</span>
                <span className="font-bold text-maroon">9:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Friday</span>
                <span className="font-bold text-maroon">9:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Saturday</span>
                <span className="font-bold text-maroon">By Appointment</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Sunday</span>
                <span className="font-bold text-maroon">Closed</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-600 italic">
                All appointments HAVE to be scheduled prior.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
