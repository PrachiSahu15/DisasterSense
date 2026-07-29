"use client";

interface Props{
total:number;
}

export default function MapStatistics({total}:Props){

return(

<div className="absolute top-5 right-5 z-[1000] bg-white rounded-2xl shadow-xl p-5 w-64">

<h3 className="font-bold text-lg mb-4">

🤖 AI Intelligence

</h3>

<div className="space-y-3">

<div className="flex justify-between">

<span>Risk Score</span>

<span className="font-bold text-red-500">

82%

</span>

</div>

<div className="w-full bg-gray-200 rounded-full h-2">

<div className="bg-red-500 h-2 rounded-full w-[82%]" />

</div>

<div className="flex justify-between">

<span>Total</span>

<span>{total}</span>

</div>

<div className="flex justify-between">

<span>Status</span>

<span className="text-green-600">

Monitoring

</span>

</div>

</div>

</div>

);

}