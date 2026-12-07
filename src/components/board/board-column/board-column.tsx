import "./board-column.css";
import Card from "../../card/card.tsx";
import type {BoardColumnType, StageType} from "../../../types/application.ts";
import Button from "../../button/button.tsx";

export interface BoardColumnProps {
    column: BoardColumnType;
    addNewCard: (stage: StageType) => void;
}

const STAGE_CLASS: Record<StageType, string> = {
    Wishlist: "row--wishlist",
    Applied: "row--applied",
    Interview: "row--interview",
    Offer: "row--offer",
};

export default function BoardColumn({column, addNewCard}: BoardColumnProps) {
    return <section className="column">
        <div className={`row ${STAGE_CLASS[column.stage]} text-normal`}>
            <span className="bold">{column.stage}</span><span className="row--cards-total">{column.cards.length}</span>
        </div>
        {column.cards.map(card => (
            <Card key={card.id} {...card} />
        ))}
        <div className="row--last">
            <Button variant="secondary" border="none" onClick={() => addNewCard(column.stage)}>+ Add Card</Button>
        </div>
    </section>
}