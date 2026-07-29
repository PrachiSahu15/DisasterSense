"use client";

import { useEffect, useState } from "react";
import { getWeather } from "@/services/weather";

export default function useWeather(){

const [weather,setWeather]=useState<any>(null);

useEffect(()=>{

getWeather().then(setWeather);

},[]);

return weather;

}