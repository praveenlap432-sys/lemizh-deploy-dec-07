const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export function token() { return typeof window === "undefined" ? "" : localStorage.getItem("leamizh_admin_token") || ""; }
export async function api<T=any>(path:string, options:RequestInit={}) : Promise<T> {
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  const t=token(); if(t) headers.set("Authorization", `Bearer ${t}`);
  const res=await fetch(`${API_URL}${path}`,{...options,headers});
  const data=await res.json().catch(()=>({message:"Unexpected server response"}));
  if(!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data as T;
}
