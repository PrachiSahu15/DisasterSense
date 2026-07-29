"use client";

import {
  Activity,
  Plus,
  ShieldCheck,
  CloudRain,
} from "lucide-react";

interface Props{
    onAdd:()=>void;
}

export default function ResourceHeader({
    onAdd,
}:Props){

return(

<div className="flex items-center justify-between mb-10">

<div>

<h1 className="text-5xl font-bold flex items-center gap-3">

🚑 Emergency Resource Center

</h1>

<p className="text-slate-500 mt-3 text-lg">

Live Emergency Operations & NGO Coordination

</p>

</div>

<div className="flex items-center gap-4">

<div className="px-5 py-3 rounded-2xl bg-red-50">

<div className="flex items-center gap-2">

<Activity className="text-red-500"/>

LIVE

</div>

</div>

<div className="px-5 py-3 rounded-2xl bg-blue-50">

<CloudRain className="text-blue-600"/>

Flood Alert

</div>

<div className="px-5 py-3 rounded-2xl bg-green-50">

<ShieldCheck className="text-green-600"/>

AI Active

</div>

<button

onClick={onAdd}

className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-6 py-4 flex gap-2"

>

<Plus/>

Dispatch

</button>

</div>

</div>

)

}