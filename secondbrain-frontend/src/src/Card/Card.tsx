import { useNavigate } from "react-router-dom";
import { ShareIcon } from "../../icon/ShareIcon";
interface CardProps {
  title: string;
  link: string;
  type: "twitter" | "youtube";
}

const Card = ({ title, link, type }: CardProps) => {
  const getYouTubeId = (url: string): string | null => {
    try {
      const parsedUrl = new URL(url);
      if (parsedUrl.hostname === "youtu.be") {
        return parsedUrl.pathname.split("/")[1];
      }
      return parsedUrl.searchParams.get("v");
    } catch {
      return null;
    }
  };

  const navigate = useNavigate();
  return (
    <div className="bg-white shadow-md p-4 rounded-md w-82 h-129 border-[1px]- border-slate-100 outline-slate-100">
      <div className="flex justify-between ">
        {/* left part */}
        <div className=" left flex  items-center text-sm">
          <div className="flex items-center  text-sm">
            <ShareIcon className="w-3" />
            {title}
          </div>
        </div>
        {/* right part */}
        <div className="right flex items-center">
          <ShareIcon className="w-3" onClick={() => navigate(link)} />
          <span className="text-xs text-gray-500 ml-1">Share</span>
        </div>
      </div>

      <div className="w-full aspect-video mt-2">
        {type === "youtube" && (
          <iframe
            src={`https://www.youtube.com/embed/${getYouTubeId(link)}`}
            title="YouTube video player"
            className="w-full h-full rounded-md"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        )}

        {type === "twitter" && (
          <blockquote className="twitter-tweet">
            <a href={link.replace("x.com", "twitter.com")}></a>
          </blockquote>
        )}
      </div>
    </div>
  );
};

export default Card;
