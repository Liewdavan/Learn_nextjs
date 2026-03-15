'use server'

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export const crateCamps = async(prevState,formData)=>{
    // const title = formData.get('title')
    //  const location = formData.get('location')
    const rawData = Object.fromEntries(formData)
    // revalidatePath('/camp')
    // redirect('/')
    console.log(rawData);
    return 'create camp success'
    
}