interface SideBarItemProps{
    text: string;
    Icon: React.ElementType;
}
const SideBarItem = ({ text, Icon }: SideBarItemProps) => {
  return (
    <div className="flex items-center gap-2 p-2 hover:bg-gray-200 cursor-pointer">
          <Icon className="w-5 h-5 hover:bg-gray-200 roundedd " />
      <span>{text}</span>
    </div>
  )
}

export default SideBarItem