import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import dbService from "../appwrite/database";
import { Container, Postcard } from "../components";

function Home() {
  const [posts, setposts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    dbService.listPost().then((post) => {
      if (post) setposts(post.documents);
    });
  }, []);

  // Empty State
  if (posts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <Container>
          <div className="bg-stone-100 rounded-3xl p-12 max-w-lg mx-auto shadow-2xl border border-stone-200">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Welcome to UxVerse
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              No posts yet. Be the first to create something beautiful.
            </p>
            <button
              onClick={() => navigate("/add-post")}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 transform hover:-translate-y-1"
            >
              Create Your First Post
            </button>
          </div>
        </Container>
      </div>
    );
  }

  // Posts Grid
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-16">
      <Container>
        {/* Light Content Section */}
        <div className="bg-stone-100 rounded-3xl p-8 md:p-12 shadow-2xl border border-stone-200">
          <header className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              Latest Posts
            </h1>
            <p className="text-gray-500 text-sm tracking-wider">
              Fresh from the community
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div
                key={post.$id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <Postcard {...post} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Home;
