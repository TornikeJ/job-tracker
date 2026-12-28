import SearchInput from "../../../../components/ui/search-input/search-input.tsx";
import Button from "../../../../components/ui/button/button.tsx";
import "./application-header.css";

interface HeaderProps {
    activeApplications: number;
    total: number;
    onSearch: (value: string) => void;
    handleAddNewCard: () => void;
}

export default function ApplicationHeader({activeApplications, total, onSearch, handleAddNewCard}: HeaderProps) {
    return <header className="application-header">
        <div>
            <h2>Applications</h2>
            <p className="text-normal">{activeApplications} active of {total} applications</p>
        </div>
        <div className="application-header-actions">
            <SearchInput onSearch={onSearch}/>
            <Button onClick={() => handleAddNewCard()}>New application</Button>
        </div>
    </header>
}
