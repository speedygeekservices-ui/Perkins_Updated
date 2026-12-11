import { Clock } from "lucide-react";

export function BusinessHours() {
  return (
    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
      <div className="flex items-center gap-3 mb-4">
        <Clock className="w-5 h-5 text-gold" />
        <h3 className="font-bold text-gray-900">Business Hours</h3>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Monday - Thursday</span>
          <span className="font-medium text-gray-900">9:00 AM - 5:00 PM</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Friday</span>
          <span className="font-medium text-gray-900">9:00 AM - 4:00 PM</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Saturday</span>
          <span className="font-medium text-gray-900">By Appointment</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Sunday</span>
          <span className="font-medium text-gray-900">Closed</span>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-600 italic">All appointments must be scheduled prior.</p>
        </div>
      </div>
    </div>
  );
}
