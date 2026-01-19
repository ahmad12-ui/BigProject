import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import dbService from "../../appwrite/database";
import { useSelector } from "react-redux";
import { Input, RTE, Button, SelectComponent } from "../index";

function PostForm({ post }) {
  const { register, handleSubmit, control, watch, setValue, getValues } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.slug || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);

  const submit = async (data) => {
    if (post) {
      const file = data.image[0]
        ? await dbService.uploadfile(data.image[0])
        : null;
      if (file) await dbService.deletefile(post.featuredImage);
      const dbPost = await dbService.updatePost(post.$id, {
        ...data,
        featuredImage: file ? file.$id : undefined,
      });
      if (dbPost) navigate(`/post/${dbPost.$id}`);
    } else {
      const file = data.image[0]
        ? await dbService.uploadfile(data.image[0])
        : null;
      console.log("this is file ", file);
      console.log("at creation", userData.$id);
      const dbPost = await dbService.createPost({
        ...data,
        featuredImage: file?.$id,
        userId: userData?.$id || "",
      });
      console.log("this is dbpost", dbPost);
      console.log(`/post/${dbPost.$id}`);

      if (dbPost) {
        navigate(`/post/${dbPost.$id}`);
      }
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");
    return "";
  }, []);

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue]);

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap gap-8 p-6">
      <div className="flex-1 min-w-[300px]">
        <Input
          label="Title"
          type="text"
          placeholder="enter title here"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug"
          type="text"
          placeholder="auto-generated"
          {...register("slug", { required: true })}
          onInput={(e) =>
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            })
          }
        />
        <RTE
          label="Content"
          name="content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>

      <div className="w-full max-w-xs space-y-6">
        <Input
          label="Featured Image"
          type="file"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && (
          <div className="mb-4">
            <img
              src={dbService.getfilePreview(post.featuredImage)}
              alt={post.title}
              className="rounded-lg w-full border border-white border-opacity-20"
            />
          </div>
        )}
        <SelectComponent
          label="Status"
          options={["active", "inactive"]}
          {...register("status", { required: true })}
        />
        <Button
          type="submit"
          bgColor={post ? "bg-green-600" : "bg-purple-600"}
          className="w-full"
        >
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;
