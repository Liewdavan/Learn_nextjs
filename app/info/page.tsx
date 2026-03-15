import Counter from "@/components/Counter"
import Image from "next/image"

const url = 'https://picsum.photos/200/300?grayscale'

const InfoPage = () => {
   
  return (
    <div>InfoPage
    <Image 
    src={url} 
    alt="Random image" 
    width={200} 
    height={300} />
    </div>
  )
}
export default InfoPage