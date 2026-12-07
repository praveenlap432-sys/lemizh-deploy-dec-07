import { api } from "@/lib/api";
export async function uploadMedia(file:File,folder:string):Promise<string>{
 const form=new FormData();form.append("file",file);form.append("folder",folder);
 const result=await api<{url:string}>("/upload",{method:"POST",body:form});return result.url;
}
