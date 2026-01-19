import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import dbService from "../appwrite/database";
import { useSelector } from "react-redux";
import { Container, Button } from "../components";
import parse from "html-react-parser";

function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = post && userData ? post.userId === userData.$id : false;

  console.log("this is post", post);
  console.log("isAuthor", isAuthor, "userData", userData.$id);

  useEffect(() => {
    if (slug) {
      dbService.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    }
  }, [slug, navigate]);
  console.log("this is post after useEffect", post);
  const deletePost = () => {
    console.log("this is delete function ", post, post.$id);

    dbService.deletePost(post.$id).then((status) => {
      if (status) {
        dbService.deletefile(post.featuredImage);
        navigate("/");
      }
    });
  };

  return post ? (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-12">
      <Container>
        <article className="max-w-4xl mx-auto flex flex-col justify-center items-center bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white border-opacity-10">
          <img
            src={dbService.getfilePreview(post.featuredImage)}
            alt={post.title}
            className="w-auto h-auto   rounded-xl mb-8 shadow-lg"
          />

          {isAuthor && (
            <div className="flex gap-4 mb-6 justify-center">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-green-600" className="hover:bg-green-500">
                  Edit
                </Button>
              </Link>
              <Button
                bgColor="bg-red-600"
                onClick={deletePost}
                className="hover:bg-red-500"
              >
                Delete
              </Button>
            </div>
          )}

          <h1 className="text-4xl font-bold text-white mb-6 text-center bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
            {post.title}
          </h1>

          <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed">
            {parse(post.content)}
          </div>
        </article>
      </Container>
    </div>
  ) : null;
}

export default Post;
