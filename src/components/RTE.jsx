import { Editor } from "@tinymce/tinymce-react";
import React from "react";
import { Controller } from "react-hook-form";
import Conf from "../config/config";

export default function RTE({ name, label, control, defaultValue = "" }) {
  return (
    <div className="w-full mb-6">
      {label && (
        <label className="inline-block mb-2 text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      <Controller
        name={name || "content"}
        control={control}
        render={({ field: { onChange } }) => (
          <Editor
            apiKey={Conf.tinyMcyApiKey}
            initialValue={defaultValue}
            init={{
              height: 500,
              menubar: false,
              plugins: [
                "advlist",
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "help",
                "wordcount",
              ],
              toolbar:
                "undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help",
              content_style:
                "body { font-family:Helvetica,Arial,sans-serif; font-size:14px; background: #1a1a1a; color: #e5e7eb; }",
              branding: false,
              skin: "oxide-dark",
              content_css: "dark",
            }}
            onEditorChange={onChange}
          />
        )}
      />
    </div>
  );
}
