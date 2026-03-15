import Navbar from "@/components/Navbar"
import './globals.css'
import { Metadata } from "next"

export const metadatd:Metadata ={
  title: 'liew Nextja',
//   description: "liew Nextja 15",
//   keywords:"liew"
 }

const layout = ({children}) => {
  return (
    <html>
      <body>
        <Navbar/>
        {children}
      </body>
    </html>
  )
}
export default layout