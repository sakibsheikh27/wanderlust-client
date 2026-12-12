import DestinationsGrid from "@/components/destinations-grid";
import { Suspense } from "react";

const dataPromise = async () => {
    const res = await fetch("http://localhost:5000/destination");

    const destinations = await res.json();

    return destinations;
};

const DestinationsPage = () => {
    return (
        <div>
            <Suspense fallback={<p>Loading destinations...</p>}>
                <DestinationsGrid
                    dataPromise={dataPromise()}
                />
            </Suspense>
        </div>
    );
};

export default DestinationsPage;