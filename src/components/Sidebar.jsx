import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchRestaurantsByCategory, selectRestaurant, searchRestaurants, updateCategory, updateKeyword } from "../store/restaurantSearchSlice";
import SidebarHeader from "./sidebar/SidebarHeader";
import SidebarSearchArea from "./sidebar/SidebarSearchArea";
import RestaurantList from "./sidebar/RestaurantList";
import Pagination from "./Pagination";
import { RESTAURANT_PAGE_SIZE } from "../constants/restaurant";

const Sidebar = ({ sidebarOpen, onClose }) => {
    const dispatch = useDispatch();
    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("");

    const { pageInfo, restaurants, boundingBox, selectedRestaurant } = useSelector((state) => state.restaurant);
    const loading = useSelector((state) => {
        const restaurantState = state.restaurant;
        return restaurantState.loading[searchRestaurants.typePrefix] || restaurantState.loading[searchRestaurantsByCategory.typePrefix];
    });

    const handleRestaurantClick = (restaurant) => {
        dispatch(selectRestaurant(restaurant));
        if (window.matchMedia("(max-width: 767px)").matches) onClose();
    };

    const handleSearch = () => {
        dispatch(updateKeyword(keyword));
        if (!boundingBox && keyword.length == 0 && category.length > 0) {
            dispatch(
                searchRestaurantsByCategory({
                    page: 1,
                    size: RESTAURANT_PAGE_SIZE,
                    category: category,
                }),
            );
        } else {
            dispatch(
                searchRestaurants({
                    page: 1,
                    size: RESTAURANT_PAGE_SIZE,
                    keyword,
                    category,
                    boundingBox,
                }),
            );
        }
    };

    const handleKeywordChange = (value) => {
        setKeyword(value);

        dispatch(updateKeyword(value));
    };

    const handleCategoryChange = (category) => {
        setCategory(category);

        dispatch(updateCategory(category));
        setKeyword("");
        dispatch(updateKeyword(""));

        if (boundingBox) {
            dispatch(searchRestaurants({ page: 1, size: RESTAURANT_PAGE_SIZE, keyword: "", category, boundingBox }));
        } else {
            dispatch(searchRestaurantsByCategory({ page: 1, size: RESTAURANT_PAGE_SIZE, category }));
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const handlePageChange = (newPage) => {
        if (!boundingBox && keyword.length == 0 && category.length > 0) {
            dispatch(
                searchRestaurantsByCategory({
                    page: newPage,
                    size: RESTAURANT_PAGE_SIZE,
                    category,
                }),
            );
        } else {
            dispatch(
                searchRestaurants({
                    page: newPage,
                    size: RESTAURANT_PAGE_SIZE,
                    keyword,
                    category,
                    boundingBox,
                }),
            );
        }
    };

    return (
        <aside className={`map-panel map-panel--search ${sidebarOpen ? "is-open" : ""}`} aria-label="음식점 찾기" aria-hidden={!sidebarOpen} inert={!sidebarOpen}>
            <div className="flex min-h-0 h-full flex-col bg-white">
                <SidebarHeader onClose={onClose} />

                <SidebarSearchArea keyword={keyword} onkeywordChange={handleKeywordChange} onSearch={handleSearch} onKeyPress={handleKeyPress} onCategoryChange={handleCategoryChange} loading={loading} />

                {keyword && (
                    <div className="px-6 py-3 bg-blue-50 border-b border-gray-200">
                        <p className="text-sm text-gray-600">
                            검색어: <span className="font-semibold text-gray-800">{keyword}</span>
                        </p>
                    </div>
                )}

                <RestaurantList restaurants={restaurants} selectedRestaurant={selectedRestaurant} keyword={keyword} loading={loading} onRestaurantClick={handleRestaurantClick} />
                {restaurants.length > 0 && <Pagination currentPage={pageInfo.currentPage} totalPages={pageInfo.totalPages} onPageChange={handlePageChange} />}
            </div>
        </aside>
    );
};

export default Sidebar;
