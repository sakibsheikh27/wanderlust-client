import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Globe,
  Tag,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const DetailsPage = ({ data }) => {

    const destination = data;

    return (
        <main className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-6xl mx-auto px-4">

        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/destinations">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Destinations
          </Link>
        </Button>

        {/* Hero Image */}
        <div className="relative h-[300px] md:h-[500px] overflow-hidden rounded-2xl">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1152px"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

          <div className="absolute bottom-8 left-8 text-white">
            <Badge className="mb-3 bg-white text-black">
              {destination.category}
            </Badge>

            <h1 className="text-3xl md:text-5xl font-bold">
              {destination.name}
            </h1>

            <p className="flex items-center gap-2 mt-3">
              <MapPin size={18} />
              {destination.destination}
            </p>
          </div>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                About This Destination
              </h2>

              <p className="text-slate-600 leading-8">
                {destination.description}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-5">
                Destination Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <Card>
                  <CardContent className="flex items-center gap-4 p-5">
                    <Globe className="text-blue-600" size={25} />
                    <div>
                      <p className="text-sm text-slate-500">Country</p>
                      <p className="font-semibold">
                        {destination.country}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-center gap-4 p-5">
                    <MapPin className="text-blue-600" size={25} />
                    <div>
                      <p className="text-sm text-slate-500">Location</p>
                      <p className="font-semibold">
                        {destination.destination}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-center gap-4 p-5">
                    <Tag className="text-blue-600" size={25} />
                    <div>
                      <p className="text-sm text-slate-500">Category</p>
                      <p className="font-semibold capitalize">
                        {destination.category}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-center gap-4 p-5">
                    <CalendarDays className="text-blue-600" size={25} />
                    <div>
                      <p className="text-sm text-slate-500">
                        Departure Date
                      </p>
                      <p className="font-semibold">
                        {destination.departureDate}
                      </p>
                    </div>
                  </CardContent>
                </Card>

              </div>
            </section>

          </div>

          {/* Booking Card */}
          <div>
            <Card className="sticky top-24 shadow-md">
              <CardContent className="p-6 space-y-6">

                <div>
                  <p className="text-sm text-slate-500">
                    Package Price
                  </p>

                  <h2 className="text-4xl font-bold text-blue-600 mt-2">
                    ${destination.price}
                    <span className="text-sm font-normal text-slate-500">
                      {" "} / person
                    </span>
                  </h2>
                </div>

                <div className="border-t pt-5 space-y-4">

                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="text-green-600" size={18} />
                    Beautiful destination
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="text-green-600" size={18} />
                    Amazing travel experience
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="text-green-600" size={18} />
                    Explore local attractions
                  </div>

                </div>

                <Button className="w-full" size="lg">
                  Book This Trip
                </Button>

                <p className="text-xs text-center text-slate-500">
                  Start your next adventure with Wanderlust.
                </p>

              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </main>
    );
};

export default DetailsPage;