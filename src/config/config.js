const Conf = {
  appWriteUrl: import.meta.env.VITE_APPWRITE_URL,
  appWriteProjectId: import.meta.env.VITE_APPWRITE_PROJECT_ID,
  appWriteCollectionId: import.meta.env.VITE_APPWRITE_COLLECTION_ID,
  appWriteDatabaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
  appWriteBucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,

  tinyMcyApiKey: import.meta.env.VITE_TINYMCY_API_KEY,
};

export default Conf;
