const AboutDetailPage = async ({params}) => {
    const {id} = await params;
    console.log(id)
  return (
    <div>AboutDetailPage
      {id}
    </div>
  )
}
export default AboutDetailPage