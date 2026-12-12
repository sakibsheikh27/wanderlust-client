
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  ImagePlus,
  Plane,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AddDestinationPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    category: "",
    price: "",
    destination: "",
    departureDate: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSelectChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
   

    const response = await fetch(
        `http://localhost:5000/add-destination`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();



    console.log(result);
    // Later: Send formData to your API
  };

  return (
    <div className="min-h-screen bg-muted/30 px-4 py-10">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4 -ml-3">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>

          <h1 className="text-3xl font-bold tracking-tight">
            Add New Destination
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Create an exciting travel package for your customers.
          </p>
        </div>

        {/* Form */}
        <div className="rounded-xl border bg-card p-6 shadow-sm sm:p-8">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-teal-100 p-3 text-teal-700">
              <Plane className="h-6 w-6" />
            </div>

            <div>
              <h2 className="font-semibold text-lg">
                Travel Package Information
              </h2>
              <p className="text-sm text-muted-foreground">
                Fill in the details below.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name & Country */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Destination Name *
                </label>
                <Input
                  name="name"
                  placeholder="e.g. Bali Paradise"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Country *
                </label>
                <Select
                  value={formData.country}
                  onValueChange={(value) =>
                    handleSelectChange("country", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="italy">Italy</SelectItem>
                    <SelectItem value="france">France</SelectItem>
                    <SelectItem value="switzerland">Switzerland</SelectItem>
                    <SelectItem value="indonesia">Indonesia</SelectItem>
                    <SelectItem value="japan">Japan</SelectItem>
                    <SelectItem value="maldives">Maldives</SelectItem>
                    <SelectItem value="thailand">Thailand</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>

            {/* Category & Price */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Category *
                </label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    handleSelectChange("category", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beach">Beach</SelectItem>
                    <SelectItem value="mountain">Mountain</SelectItem>
                    <SelectItem value="adventure">Adventure</SelectItem>
                    <SelectItem value="historical">Historical</SelectItem>
                    <SelectItem value="city">City Tour</SelectItem>
                    <SelectItem value="nature">Nature</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Price (USD) *
                </label>
                <Input
                  type="number"
                  name="price"
                  placeholder="e.g. 1200"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            {/* Destination & Departure Date */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Destination *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    name="destination"
                    placeholder="e.g. Ubud, Bali"
                    className="pl-9"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Departure Date *
                </label>
                <div className="relative">
                  <CalendarDays className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="date"
                    name="departureDate"
                    className="pl-9"
                    value={formData.departureDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

            </div>

            {/* Image URL */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Image URL *
              </label>
              <div className="relative">
                <ImagePlus className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="url"
                  name="image"
                  placeholder="https://example.com/image.jpg"
                  className="pl-9"
                  value={formData.image}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Description *
              </label>
              <Textarea
                name="description"
                placeholder="Describe this amazing travel destination..."
                className="min-h-32 resize-none"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

              <Button variant="outline" type="button" asChild>
                <Link href="/dashboard">
                  Cancel
                </Link>
              </Button>

              <Button
                type="submit"
                className="bg-teal-600 hover:bg-teal-700"
              >
                <Plane className="mr-2 h-4 w-4" />
                Add Travel Package
              </Button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddDestinationPage;
