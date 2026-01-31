import { X } from "../icon/X";
import { YoutubeIcon } from "../icon/YoutubeIcon"
import SideBarItem from "./SideBarItem"

const SideBar = () => {
    return (
      <div className="">
        <SideBarItem text={"Youtube"} Icon={YoutubeIcon} />
        <SideBarItem text={"X"} Icon={X} />
      </div>
    );
}
export default SideBar