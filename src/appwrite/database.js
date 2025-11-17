import Conf from "../config/config";
import { Client, Databases, Query, Storage, ID } from "appwrite";

export class DbService {
  client = new Client();
  databases;
  bucket;
  constructor() {
    this.client
      .setProject(Conf.appWriteProjectId)
      .setEndpoint(Conf.appWriteUrl);
    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ slug, content, title, featuredImage, status, userId }) {
    try {
      return await this.databases.createDocument(
        Conf.appWriteDatabaseId,
        Conf.appWriteCollectionId,
        slug,
        { title, content, featuredImage, status, userId }
      );
    } catch (error) {
      console.log("appwrite :: createPOst", error);
    }
  }

  async updatePost(slug, { content, title, featuredImage, status }) {
    try {
      return await this.databases.updateDocument(
        Conf.appWriteDatabaseId,
        Conf.appWriteCollectionId,
        slug,
        {
          content,
          title,
          featuredImage,
          status,
        }
      );
    } catch (error) {
      console.log("appwrite updatePost ", error);
    }
  }

  async deletePost(slug) {
    try {
      console.log("this is log of delete post", slug);

      await this.databases.deleteDocument(
        Conf.appWriteDatabaseId,
        Conf.appWriteCollectionId,
        slug
      );
      return true;
    } catch (error) {
      console.log("appwrite serive :: deletePost :: error", error);
      return false;
    }
  }

  async getPost(slug) {
    console.log("this is my slug ", slug);

    try {
      return await this.databases.getDocument(
        Conf.appWriteDatabaseId,
        Conf.appWriteCollectionId,
        slug
      );
    } catch (error) {
      console.log("appwrite :: getpost", error);
      return false;
    }
  }

  async listPost({ queries } = {}) {
    try {
      queries = queries || [Query.equal("status", "active")]; // default query
      return await this.databases.listDocuments(
        Conf.appWriteDatabaseId,
        Conf.appWriteCollectionId,
        queries
      );
    } catch (error) {
      console.log("Appwrite service :: listPost :: error", error);
      return null; // safer than false
    }
  }
  async inActivelistPost({ queries = [] } = {}) {
    try {
      // always force inactive filter
      queries.push(Query.equal("status", "inactive"));

      return await this.databases.listDocuments(
        Conf.appWriteDatabaseId,
        Conf.appWriteCollectionId,
        queries
      );
    } catch (error) {
      console.log("Appwrite service :: listPost :: error", error);
      return null;
    }
  }

  async uploadfile(file) {
    try {
      return await this.bucket.createFile(
        Conf.appWriteBucketId,
        ID.unique(),
        file
      );
    } catch (error) {
      console.log("upload file error ", error);
    }
  }

  async deletefile(fileId) {
    try {
      console.log("this is fileID", fileId);

      return await this.bucket.deleteFile(Conf.appWriteBucketId, fileId);
    } catch (error) {
      console.log("delete file error", error);
      return false;
    }
  }
  getfilePreview(fileId) {
    try {
      return this.bucket.getFileView(Conf.appWriteBucketId, fileId);
    } catch (error) {
      console.log("error :: getfilepreview :: ", error);
    }
  }

  // getfilePreview({ fileId }) {
  //   return this.bucket.getFilePreview(Conf.appWriteBucketId, fileId);
  // }
}

const dbService = new DbService();
export default dbService;
