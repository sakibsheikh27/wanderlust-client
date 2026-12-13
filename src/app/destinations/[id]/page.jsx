import DetailsPage from '@/components/DetailsPage';
import React, { Suspense } from 'react';

const DestinationDetailsPage = async({params}) => {

    const {id} = await params;
    const res = await fetch(`http://localhost:5000/destination/${id}`);
    const data = await res.json();

    console.log(data)
    return (
        <div>
            <Suspense fallback={<p>Loading Details....</p>}>
                <DetailsPage data={data}></DetailsPage>
            </Suspense>
        </div>
    );
};

export default DestinationDetailsPage;