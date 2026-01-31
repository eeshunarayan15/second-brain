import { useState } from "react";
import { CrossIcon } from "../icon/CrossIcon";
import Button from "../src/Button/Button";
import Input from "../src/Input/Input";

import toast from "react-hot-toast";
interface CreateContentModalProps {
  open: boolean;
  onClose: () => void;
}
const CreateContentModal = ({ open, onClose }: CreateContentModalProps) => {
  const handleBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent closing if clicking inside the modal content
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  enum ContentType {
    Youtube = "youtube",
    Twitter = "twitter",
  }

  const [data, setData] = useState({
    title: "",
    link: "",
  });
  const [type, setType] = useState(ContentType.Youtube);
  const handleSubmit = async  () => {
    const payLoad = {
      ...data,
      type
    }
    try {
      const response = await fetch("http://localhost:3000/api/v1/content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:`Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(payLoad),
      });
      if (!response.ok) {
        throw new Error("Failed to submit content");
      }

      const result = await response.json();
      console.log("Submitted successfully:", result);
      toast("content created Sucessfully");
      setData({ title: "", link: "" });
      setType(ContentType.Youtube);
      onClose(); // Close modal
    } catch (error) {
      console.error("Error submitting content:", error);
      toast.error("Failed to submit content. Please try again.");

      
    }
  }

  return (
    <div>
      {open && (
        <div
          onClick={handleBackgroundClick}
          className="w-screen h-screen bg-slate-500 fixed top-0 left-0 opacity-60 flex justify-center"
        >
          <div className=" flex flex-col justify-center">
            <span className=" bg-white opacity-100 p-4 rounded-md  ">
              <div className=" flex justify-end">
                <CrossIcon onClick={onClose} className="w-6" />
              </div>
              <div>
                <Input
                  value={data.link}
                  onChange={(e) =>
                    setData((prev) => ({ ...prev, link: e.target.value }))
                  }
                  placeholder="Enter the Link"
                />
                <Input
                  value={data.title}
                  onChange={(e) =>
                    setData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="Enter the Title"
                />
                <div>
                  <Button
                    text="Youtube"
                    onClick={() => setType(ContentType.Youtube)}
                    variant={
                      type === ContentType.Youtube ? "primary" : "secondary"
                    }
                  />
                  <Button
                    onClick={() => setType(ContentType.Twitter)}
                    text="Twitter"
                    variant={
                      type === ContentType.Twitter ? "primary" : "secondary"
                    }
                  />
                </div>
                <div className="flex justify-center mt-4">
                  <Button onClick={handleSubmit} variant="primary" text="submit" />
                </div>
              </div>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateContentModal;
