import React, { useEffect, useState } from "react";
import dbService from "../appwrite/database";
import { Container } from "../components";
import { Postcard, Button } from "../components";
import { Link } from "react-router-dom";
function InActive() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    dbService.inActivelistPost([]).then((posts) => {
      console.log("this is inactive post", posts);
      if (posts) setPosts(posts.documents);
    });
  }, []);

  console.log("this is inactive posts", posts);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-12">
      <Container>
        <h1 className="text-3xl font-bold text-white mb-10 text-center bg-gradient-to-r from-white via-white to-purple-300 bg-clip-text text-transparent">
          All Posts
        </h1>
        {posts.length === 0 ? (
          <p className="text-center text-gray-400 text-lg">
            No posts available.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div
                key={post.$id}
                className="transform hover:scale-105 transition-transform duration-300"
              >
                <Postcard {...post} textColor={"text-red-500"} />
              </div>
            ))}
          </div>
        )}
        <Button className="mt-7 h-full">
          <Link to={"/all-posts"}>BACK</Link>
        </Button>
      </Container>
    </div>
  );
}

export default InActive;
