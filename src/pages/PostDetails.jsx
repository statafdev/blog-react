import { useParams } from "react-router-dom";

export default function PostDetails({ posts }) {
  const { id } = useParams();

  console.log(id);
  return <div>{posts[id].title}</div>;
}
