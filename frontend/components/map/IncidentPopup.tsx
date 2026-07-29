"use client";

interface Props{

incident:any;

}

export default function IncidentPopup({incident}:Props){

return(

<div className="w-52">

<h3 className="font-bold text-lg">

{incident.disaster_type}

</h3>

<div className="mt-3 space-y-2 text-sm">

<p>

🔥 Severity

<strong>

 {incident.severity}

</strong>

</p>

<p>

📍 Status

<strong>

 {incident.status}

</strong>

</p>

<button className="mt-3 w-full bg-blue-600 text-white rounded-lg py-2">

View Details

</button>

</div>

</div>

);

}