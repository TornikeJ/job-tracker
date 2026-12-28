import "./search-input.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faSearch} from "@fortawesome/free-solid-svg-icons";
import Input from "../input/input.tsx";

export default function SearchInput({onSearch}: {onSearch: (value: string) => void}) {
    return <div className="search-input">
        <FontAwesomeIcon icon={faSearch} size="sm"/>
        <Input type="search" aria-label="Search applications" placeholder="Search" size="sm" border="none"
               onChange={event => onSearch(event.target.value)}/>
    </div>
}
