import { queryOptions } from "@tanstack/react-query";
import { getProduct, listBanners, listProducts } from "./store.functions";
export type Product = Awaited<ReturnType<typeof listProducts>>[number];
export type Banner = Awaited<ReturnType<typeof listBanners>>[number];
export const productsQuery=()=>queryOptions({queryKey:["products"],queryFn:listProducts,staleTime:30000});
export const productQuery=(slug:string)=>queryOptions({queryKey:["products",slug],queryFn:()=>getProduct({data:{slug}}),staleTime:30000});
export const bannersQuery=()=>queryOptions({queryKey:["banners"],queryFn:listBanners,staleTime:30000});
