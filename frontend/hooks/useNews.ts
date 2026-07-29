"use client";

import { useEffect, useState } from "react";
import { getNews } from "@/services/mission";

export default function useNews(){

const [news,setNews]=useState([]);

useEffect(()=>{

getNews().then(setNews);

},[]);

return news;

}