import { useSearchParams } from "react-router"

const Products = () => {
    const [searchParams,setSearchParams]=useSearchParams()

    const search=searchParams.get('search') || ''
    const category=searchParams.get('category') || 'all'
    const sort=searchParams.get('sort') || 'none'
    const page=Number(searchParams.get('page')) || 1
    
  return (
    <div>
        <h1>Products</h1>
    </div>
  )
}

export default Products