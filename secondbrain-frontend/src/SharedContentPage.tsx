import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function SharedContentPage() {
  const { hash } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  console.log("Hash from URL:", hash);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/api/v1/brain/${hash}`
        );

        if (!response.ok) {
          toast.error("Invalid or expired link");
          setData(null);
          return;
        }

        const result = await response.json();
        console.log("Fetched Data:", result);
        setData(result); // ✅ THIS WAS MISSING
      } catch (error) {
        console.error("Failed to fetch shared content", error);
      } finally {
        setLoading(false);
      }
    };

    if (hash) fetchContent();
  }, [hash]);

  if (loading) return <p>Loading...</p>;
  if (!data) return <p>Content not found or invalid share link</p>;

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-xl font-bold">{data.content.title}</h1>
      <p>
        Shared by: <strong>{data.user?.username || "Anonymous"}</strong>
      </p>
      <a
        href={data.content.link}
        target="_blank"
        className="text-blue-500 underline"
      >
        {data.content.link}
      </a>
    </div>
  );
}
