import { Link } from "react-router-dom";

export const ProductCard = ({ post }) => {
  return (
    <div className="card h-100 border">
      <Link to={`/producto/${post.id}`} className="text-decoration-none text-dark">
        <img
          src={post.img_url}
          alt={post.titulo}
          className="card-img-top object-fit-cover"
          style={{ height: "220px" }}
        />
        <div className="card-body">
          <h6 className="card-title mb-1">{post.titulo}</h6>
          <p className="card-text fw-bold mb-0">
            ${post.precio.toLocaleString("es-CL")}
          </p>
        </div>
      </Link>
    </div>
  );
};


