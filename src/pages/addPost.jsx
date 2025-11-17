import React from "react";
import { Container, PostForm } from "../components/index";

function AddPost() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-12">
      <Container>
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8 text-center bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
            Create New Post
          </h1>
          <PostForm />
        </div>
      </Container>
    </div>
  );
}

export default AddPost;
