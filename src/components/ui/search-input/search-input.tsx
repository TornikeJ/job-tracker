import "./search-input.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faSearch} from '@fortawesome/free-solid-svg-icons';
import Input from "../input/input.tsx";

export default function SearchInput() {
    return <div className="search-input">
        <FontAwesomeIcon icon={faSearch} size={"sm"}></FontAwesomeIcon>
        <Input type="text" id="searchInput" placeholder="Search" size={'sm'} border={'none'}/>
    </div>
}