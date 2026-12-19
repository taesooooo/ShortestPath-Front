import { LuArrowLeftFromLine, LuMapPin } from "react-icons/lu";

const SidebarHeader = ({ onClose }) => {
    return (
        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 p-4 sm:p-5">
            <h1 className="flex items-center gap-2 text-xl font-bold text-gray-800 sm:text-2xl">
                <LuMapPin className="text-red-500" />
                음식점 찾기
            </h1>
            <button type="button" onClick={onClose} className="cursor-pointer rounded-md border p-1 transition-colors hover:bg-gray-100" aria-label="음식점 찾기 닫기" title="음식점 찾기 닫기">
                <LuArrowLeftFromLine size={26} className="text-gray-500" />
            </button>
        </div>
    );
};

export default SidebarHeader;
