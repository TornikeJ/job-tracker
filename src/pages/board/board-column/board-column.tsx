import "./board-column.css";
import Card from "../../../features/applications/components/card/card.tsx";
import type {Application, BoardColumnData, Stage} from "../../../features/applications/application.types.ts";
import Button from "../../../components/ui/button/button.tsx";
import {useState} from "react";
import * as React from "react";

export interface BoardColumnProps {
    column: BoardColumnData;
    addNewCard: (stage: Stage) => void;
    onDropCard: (cardId: string, targetStage: Stage) => void;
    onEditCard: (cardId: Application) => void;
}

const STAGE_CLASS: Record<Stage, string> = {
    Wishlist: "row--wishlist",
    Applied: "row--applied",
    Interview: "row--interview",
    Offer: "row--offer",
};

export default function BoardColumn({column, addNewCard, onDropCard, onEditCard}: BoardColumnProps) {
    const [isDragOver, setIsDragOver] = useState(false);

    function handleDragOver(e: React.DragEvent<HTMLElement>) {
        e.preventDefault(); // Required to allow dropping
        e.dataTransfer.dropEffect = "move";
        if (!isDragOver) setIsDragOver(true);
    }

    function handleDragLeave(e: React.DragEvent<HTMLElement>) {
        // Only reset when leaving the column itself, not when hovering over child cards
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setIsDragOver(false);
        }
    }

    function handleDrop(e: React.DragEvent<HTMLElement>) {
        e.preventDefault();
        setIsDragOver(false);
        const cardId = e.dataTransfer.getData("text/plain");
        if (cardId) {
            onDropCard(cardId, column.stage);
        }
    }

    return <section
        className={`column ${isDragOver ? "column--drag-over" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
    >
        <div className={`row ${STAGE_CLASS[column.stage]} text-normal`}>
            <span className="bold">{column.stage}</span><span className="row--cards-total">{column.cards.length}</span>
        </div>
        {column.cards.map(card => (
            <Card key={card.id} {...card} onClick={() => onEditCard(card)}/>
        ))}
        <div className="row--last">
            <Button variant="secondary" border="none" onClick={() => addNewCard(column.stage)}>+ Add Card</Button>
        </div>
    </section>
}
