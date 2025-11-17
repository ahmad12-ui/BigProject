import React, { useEffect, useState } from "react";
import { PostForm, Container } from "../components";
import { useNavigate, useParams } from "react-router-dom";
import dbService from "../appwrite/database";

function EditPost() {
  const [post, setPost] = useState(null);
  const navigate = useNavigate();
  const { slug } = useParams();

  useEffect(() => {
    if (slug) {
      dbService.getPost(slug).then((post) => {
        if (post) {
          setPost(post);
        }
      });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  return post ? (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-12">
      <Container>
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8 text-center bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
            Edit Post
          </h1>
          <PostForm post={post} />
        </div>
      </Container>
    </div>
  ) : null;
}

export default EditPost;
