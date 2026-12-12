import Image from "next/image";
import Link from "next/link";

const DestinationsGrid = async ({ dataPromise }) => {

    const destinations = await dataPromise;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">
          Explore Destinations
        </h1>
        <p className="text-gray-500">
          Discover amazing places around the world.
        </p>
      </div>

      {/* Destination Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {destinations.map((destination) => (
          <div
            key={destination._id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
          >
            {/* Image */}
            <div className="relative h-60">
              <Image
                src={destination.image}
                alt={destination.name}
                fill
                className="object-cover hover:scale-105 transition duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>

            {/* Content */}
            <div className="p-5">

              <div className="flex items-center justify-between mb-3">
                <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full capitalize">
                  {destination.category}
                </span>

                <span className="text-sm text-gray-500">
                  {destination.country}
                </span>
              </div>

              <h2 className="text-xl font-bold mb-2">
                {destination.name}
              </h2>

              <p className="text-gray-500 text-sm mb-4">
                {destination.destination}
              </p>

              <p className="text-gray-600 text-sm line-clamp-2 mb-5">
                {destination.description}
              </p>

              <div className="flex items-center justify-between border-t pt-4">

                <div>
                  <p className="text-xs text-gray-500">
                    Starting from
                  </p>
                  <p className="text-2xl font-bold text-blue-600">
                    ${Number(destination.price).toLocaleString()}
                  </p>
                </div>

                <Link
                  href={`/destinations/${destination._id}`}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm transition"
                >
                  View Details
                </Link>

              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
    );
};

export default DestinationsGrid;