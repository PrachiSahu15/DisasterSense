"use client";

const items=[

["🟢","Low"],

["🟡","Moderate"],

["🟠","High"],

["🔴","Critical"],

];

export default function MapLegend(){

return(

<div className="flex justify-center gap-5 mt-6 flex-wrap">

{items.map(([icon,label])=>(

<div
key={label}
className="bg-white shadow rounded-full px-5 py-3 flex items-center gap-2"
>

<span className="text-xl">

{icon}

</span>

<span>

{label}

</span>

</div>

))}

</div>

);

}