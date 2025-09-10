import { Link } from "react-router-dom";

export default function Home({ posts }) {
  console.log(posts);
  return (
    <div className="home">
      <h1>Welcome to the Blog Home Page</h1>
      <p>This is where the blog posts will be displayed.</p>

      <div className="posts">
        {posts.map((el, index) => {
          return (
            <Link to={"/post/" + index}>
              <div className="card" key={index}>
                <h3>{el?.title}</h3>
                <p>{el?.content}</p>
              </div>
            </Link>
          );
        })}
      </div>
      <button className="home-btn">
        <Link to="/add">Add Post</Link>
      </button>
    </div>
  );
}
