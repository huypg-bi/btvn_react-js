import { Link, useParams } from "react-router-dom";


export default function ProductList() {
    const { id } = useParams();

    return (
        <>
            <p>
                <Link to="/">Home</Link> &gt;{" "}
                <Link to="/products">Products</Link> &gt;{" "}
                Product {id}
            </p>
        </>
    )
}
